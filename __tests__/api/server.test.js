const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const express = require('express');
const cors = require('cors');

// Import schemas and models
const app = express();
let server;
app.use(cors());
app.use(express.json());

// Create Issue Schema
const issueSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true
  },
  dateReported: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'resolved'],
    default: 'open'
  }
});

const Issue = mongoose.model('Issue', issueSchema);

// Add routes
app.post('/api/issues', async (req, res) => {
  try {
    const issue = new Issue({
      description: req.body.description
    });
    const newIssue = await issue.save();
    res.status(201).json(newIssue);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.get('/api/issues', async (req, res) => {
  try {
    const issues = await Issue.find().sort({ dateReported: -1 });
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const mongoUri = mongoServer.getUri();
  await mongoose.connect(mongoUri);
  server = app.listen(); // Start the server
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
  await server.close(); // Close the server
});

describe('Issue API Endpoints', () => {
  beforeEach(async () => {
    await mongoose.connection.dropDatabase();
  });

  test('POST /api/issues - should create new issue', async () => {
    const response = await request(app)
      .post('/api/issues')
      .send({
        description: 'Test accessibility issue'
      });

    expect(response.status).toBe(201);
    expect(response.body.description).toBe('Test accessibility issue');
    expect(response.body.status).toBe('open');
  });

  test('GET /api/issues - should return all issues', async () => {
    // First create a test issue
    await request(app)
      .post('/api/issues')
      .send({
        description: 'Test issue 1'
      });

    const response = await request(app)
      .get('/api/issues');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTruthy();
    expect(response.body.length).toBe(1);
  });
});