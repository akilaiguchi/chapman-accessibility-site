import React, { useState, useEffect, useRef } from 'react';
import Map, { Source, Layer, Marker, NavigationControl } from 'react-map-gl/mapbox';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Drawer, Typography, Box, Button, TextField } from '@mui/material';
import chapmanIcon from '../assets/chapman-athletics-logo.png';
import axios from 'axios';

const MAPBOX_TOKEN = process.env.REACT_APP_MAPBOX_TOKEN;
const MARKER_CLICK_TOLERANCE = 0.0002;

const CURRENT_USER_ID = 1000;
const outerBoundary = [
  [
    [-180, -90], [180, -90], [180, 90], [-180, 90], [-180, -90]
  ]
];

const chapmanBoundary = [
  [
    [-117.859682, 33.787967], // Southwest
    [-117.859682, 33.799215], // Northwest
    [-117.848705, 33.799215], // Northeast 
    [-117.848729, 33.787959], // Southeast
    [-117.859682, 33.787967]  // Closing the loop
  ]
];

const MAP_STYLES = {
  NORMAL: "mapbox://styles/beeler123/cm8f8lt7p00wd01so4oheee2x",
  SATELLITE: "mapbox://styles/beeler123/cm7wtdn1h010x01sm7bz74gjw",
  THREEDEE: "mapbox://styles/beeler123/cm7v3j3un002j01ssdnz17bey"
};
const boundaryGeoJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [outerBoundary[0], chapmanBoundary[0]]
      }
    }
  ]
};

const layerStyle = {
  id: "boundary-mask",
  type: "fill",
  paint: {
    "fill-color": "black",
    "fill-opacity": 0.5
  }
};

const markerInsideBoundary = (point, boundary) => {
  const x = point[0], y = point[1];
  let isInside = false;
  for (let i = 0, j = boundary.length - 1; i < boundary.length; j = i++) {
    const xi = boundary[i][0], yi = boundary[i][1];
    const xj = boundary[j][0], yj = boundary[j][1];
    const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
    if (intersect) isInside = !isInside;
  }
  return isInside;
};

const MapComponent = ({ onConfirm }) => {
  const [isVoting, setIsVoting] = useState(false);
  const [voteError, setVoteError] = useState(null);
  const [userMarker, setUserMarker] = useState(null);
  const [existingMarkers, setExistingMarkers] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [mapStyle, setMapStyle] = useState(MAP_STYLES.NORMAL);
  const [viewState, setViewState] = useState({
    longitude: -117.8535,
    latitude: 33.7932,
    zoom: 16,
    pitch: 0
  });
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapKey, setMapKey] = useState(0);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([]);
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const mapRef = useRef(null);

  // Fetch existing markers
  useEffect(() => {
    const fetchExistingMarkers = async () => {
      try {

        const response = await axios.get('http://localhost:5000/api/markers');

        if (response.data && Array.isArray(response.data)) {
          const formattedMarkers = response.data.map(marker => ({
            id: marker.MarkerID,
            lat: parseFloat(marker.Latitude),
            lng: parseFloat(marker.Longitude),
            description: marker.Description,
            typeId: marker.TypeID,
            siteId: marker.SiteID,
            isExisting: true
          }));

          setExistingMarkers(formattedMarkers);
        } else {
          console.error('API response is not an array:', response.data);
        }
      } catch (error) {
        console.error('Error fetching markers:', error);
      }
    };

    fetchExistingMarkers();
  }, []);

  // Add effect for fetching comments
  useEffect(() => {
    const fetchComments = async () => {
      if (selectedMarker?.id && selectedMarker.isExisting) {
        setIsLoadingComments(true);
        try {
          const response = await axios.get(`http://localhost:5000/api/comments/marker/${selectedMarker.id}`);
          setComments(response.data);
        } catch (error) {
          console.error('Error fetching comments:', error);
        } finally {
          setIsLoadingComments(false);
        }
      }
    };

    fetchComments();
  }, [selectedMarker?.id, selectedMarker?.isExisting]);

  const handleMapClick = (event) => {
    const { lng, lat } = event.lngLat;

    // First check if click is near any existing marker
    const clickedMarker = existingMarkers.find(marker => {
      const distance = Math.sqrt(
        Math.pow(marker.lng - lng, 2) +
        Math.pow(marker.lat - lat, 2)
      );
      return distance < MARKER_CLICK_TOLERANCE;
    });

    if (clickedMarker) {
      // Open drawer for existing marker
      handleMarkerClick(clickedMarker);
      return;
    }

    // Only place new marker if inside Chapman boundary
    if (markerInsideBoundary([lng, lat], chapmanBoundary[0])) {
      const newMarker = { lat, lng, isExisting: false };
      setUserMarker(newMarker);
      setSelectedMarker(newMarker);

      if (onConfirm) {
        onConfirm(newMarker, false);
      }
    }
  };

  const handleMarkerClick = async (marker) => {
    setSelectedMarker(marker);
    setDrawerOpen(true);


    if (marker.isExisting) {
      try {
        const response = await axios.get(`http://localhost:5000/api/markers/${marker.id}/reactions`);
        const userVoteResponse = await axios.get(`http://localhost:5000/api/markers/${marker.id}/user-vote/${CURRENT_USER_ID}`);
        setSelectedMarker(prev => ({
          ...prev,
          upvotes: response.data[0]?.upvotes || 0,
          downvotes: response.data[0]?.downvotes || 0,
          userVote: userVoteResponse.data || null
        }));
      } catch (error) {
        console.error('Error fetching reactions:', error);
      }
    }

    if (onConfirm && !marker.isExisting) {
      onConfirm(marker, false);
    }
  };

  const handleConfirmMarker = () => {
    if (selectedMarker && onConfirm && !selectedMarker.isExisting) {
      // Navigate immediately when confirmed from drawer
      onConfirm(selectedMarker, true);
    }
    setDrawerOpen(false);
  };

  const setStreetView = () => {
    setMapLoaded(false);
    setMapStyle(MAP_STYLES.NORMAL);
    setViewState(prevState => ({ ...prevState, pitch: 0 }));
    setMapKey(prevKey => prevKey + 1);
  };

  const setSatelliteView = () => {
    setMapLoaded(false);
    setMapStyle(MAP_STYLES.SATELLITE);
    setViewState(prevState => ({ ...prevState, pitch: 0 }));
    setMapKey(prevKey => prevKey + 1);
  };

  const set3DView = () => {
    setMapLoaded(false);
    setMapStyle(MAP_STYLES.THREEDEE);
    setViewState(prevState => ({ ...prevState, pitch: 60 }));
    setMapKey(prevKey => prevKey + 1);
  };

  const handleLoad = () => {
    setMapLoaded(true);
  }

  const handleSubmitComment = async () => {
    if (!commentText.trim() || !selectedMarker?.id) return;

    const commentData = {
      OriginalSubmission: false,
      MarkerID: parseInt(selectedMarker.id),
      UserID: CURRENT_USER_ID,
      Comment: commentText.trim()
    };

    console.log('Sending comment data:', commentData);

    try {
      const response = await axios.post('http://localhost:5000/api/comments', commentData);
      console.log('Server response:', response.data);

      // Refresh comments after posting
      const commentsResponse = await axios.get(`http://localhost:5000/api/comments/marker/${selectedMarker.id}`);
      setComments(commentsResponse.data);
      setCommentText(''); // Clear input after successful post
    } catch (error) {
      console.error('Error posting comment:', error.response?.data || error);
      console.error('Full error object:', error);
    }
  };

  const handleVote = async (type) => {
    if (!selectedMarker?.id) return;
    setIsVoting(true);
    setVoteError(null);
    try {
      const response = await axios.post(`http://localhost:5000/api/reactions`, {
        MarkerID: selectedMarker.id,
        UserID: CURRENT_USER_ID,
        Type: type
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      const action = response.data.action;
      const votesResponse = await axios.get(`http://localhost:5000/api/markers/${selectedMarker.id}/reactions`);
      setSelectedMarker(prev => ({
        ...prev,
        upvotes: votesResponse.data[0]?.upvotes || 0,
        downvotes: votesResponse.data[0]?.downvotes || 0,
        userVote: action === 'removed' ? null : type
      }));

    } catch (error) {
      console.error('Vote failed:', error.response?.data);
      setVoteError('Failed to register vote. Please try again.');

    } finally {
      setIsVoting(false);
    }
  };

  const renderDrawerContent = () => {
    if (!selectedMarker) return null;

    if (selectedMarker.isExisting) {
      return (
        <>
          <Typography variant="h5" gutterBottom>
            Existing Issue
          </Typography>
          <Typography variant="body1" paragraph>
            Latitude: {selectedMarker.lat.toFixed(4)}<br />
            Longitude: {selectedMarker.lng.toFixed(4)}
            {selectedMarker.description && (
              <>
                <br />
                Description: {selectedMarker.description}
              </>
            )}
          </Typography>

          {/* Vote controls */}
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
            <Button
              variant={selectedMarker.userVote === 'Upvote' ? 'contained' : 'outlined'}
              color={selectedMarker.userVote === 'Upvote' ? 'success' : 'primary'}
              onClick={() => handleVote('Upvote')}
              disabled={isVoting}
              sx={{ mr: 1 }}
            >
              👍 {selectedMarker.upvotes || 0}
            </Button>

            <Button
              variant={selectedMarker.userVote === 'Downvote' ? 'contained' : 'outlined'}
              color={selectedMarker.userVote === 'Downvote' ? 'error' : 'primary'}
              onClick={() => handleVote('Downvote')}
              disabled={isVoting}
              sx={{ mr: 1 }}
            >
              👎 {selectedMarker.downvotes || 0}
            </Button>
          </Box>

          {/* Comments Section */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>
              Comments
            </Typography>

            {/* Comment Input */}
            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSubmitComment();
                  }
                }}
              />
              <Button
                variant="contained"
                onClick={handleSubmitComment}
                disabled={!commentText.trim()}
              >
                Post
              </Button>
            </Box>

            {/* Comments List */}
            {isLoadingComments ? (
              <Typography>Loading comments...</Typography>
            ) : comments.length > 0 ? (
              <Box sx={{ maxHeight: '200px', overflowY: 'auto' }}>
                {comments.map((comment) => (
                  <Box
                    key={comment.CommentID}
                    sx={{
                      p: 1,
                      mb: 1,
                      backgroundColor: 'rgba(0, 0, 0, 0.04)',
                      borderRadius: 1
                    }}
                  >
                    <Typography variant="body2">
                      {comment.Comment}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(comment.CreatedAt).toLocaleString()}
                    </Typography>
                  </Box>
                ))}
              </Box>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No comments yet. Be the first to comment!
              </Typography>
            )}
          </Box>

          {voteError && (
            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
              {voteError}
            </Typography>
          )}
          <Button
            variant="outlined"
            color="primary"
            onClick={() => setDrawerOpen(false)}
            sx={{ mt: 2 }}
          >
            Close
          </Button>
        </>
      );
    } else {
      return (
        <>
          <Typography variant="h5" gutterBottom>
            New Issue Report
          </Typography>
          <Typography variant="body1" paragraph>
            Latitude: {selectedMarker.lat.toFixed(4)}<br />
            Longitude: {selectedMarker.lng.toFixed(4)}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={handleConfirmMarker}
            sx={{ mt: 2 }}
          >
            Report Issue at This Location
          </Button>
          <Button
            variant="outlined"
            color="secondary"
            onClick={() => setDrawerOpen(false)}
            sx={{ mt: 2, ml: 2 }}
          >
            Cancel
          </Button>
        </>
      );
    }
  };

  return (
    <>
      <Map
        key={mapKey}
        ref={mapRef}
        {...viewState}
        onMove={evt => setViewState(evt.viewState)}
        style={{ height: "400px", width: "100%", borderRadius: "10px", marginBottom: "20px", position: "relative" }}
        mapStyle={mapStyle}
        mapboxAccessToken={MAPBOX_TOKEN}
        onClick={handleMapClick}
        maxBounds={[
          [-117.859653, 33.787979], // sw
          [-117.848772, 33.799174]  // ne
        ]}
        onLoad={handleLoad}
      >
        <NavigationControl position="top-left" />

        {mapLoaded && (
          <Source id="boundary" type="geojson" data={boundaryGeoJSON}>
            <Layer {...layerStyle} />
          </Source>
        )}

        {/* Display existing markers on the map */}
        {existingMarkers.map((marker) => (
          <Marker
            key={`existing-${marker.id}`}
            longitude={marker.lng}
            latitude={marker.lat}
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              handleMarkerClick(marker);
            }}
          >
            <div style={{
              width: 25,
              height: 25,
              cursor: 'pointer',
            }}>
              <img
                src={chapmanIcon}
                alt="Existing Marker"
                style={{
                  width: '100%',
                  height: '100%',
                  opacity: 0.7
                }}
              />
            </div>
          </Marker>
        ))}

        {/* Display user's new marker if exists */}
        {userMarker && (
          <Marker
            longitude={userMarker.lng}
            latitude={userMarker.lat}
            onClick={() => handleMarkerClick(userMarker)}
          >
            <img
              src={chapmanIcon}
              alt="New Marker"
              style={{
                width: 30,
                height: 30,
                cursor: 'pointer',
                filter: 'drop-shadow(0 0 5px #ff0000)' // Red glow to indicate new marker
              }}
            />
          </Marker>
        )}

        {!mapLoaded && (
          <div style={{
            position: 'absolute',
            bottom: '10px',
            left: '10px',
            backgroundColor: 'rgba(255,255,255,0.7)',
            padding: '5px 10px',
            borderRadius: '4px',
            fontSize: '12px',
            zIndex: 1
          }}>
            Loading map...
          </div>
        )}

        {/* Map view control buttons */}
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '5px',
          zIndex: 1
        }}>
          <button
            onClick={setStreetView}
            style={{
              width: '50px',
              height: '50px',
              backgroundImage: 'url("/defaultview.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              border: '1px solid #ccc',
              borderRadius: '8px',
              cursor: 'pointer',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            }}
          />

          <button
            onClick={setSatelliteView}
            style={{
              width: '50px',
              height: '50px',
              backgroundImage: 'url("/satelliteview.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              border: '1px solid #ccc',
              borderRadius: '8px',
              cursor: 'pointer',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            }}
          />

          <button
            onClick={set3DView}
            style={{
              width: '50px',
              height: '50px',
              backgroundImage: 'url("/3Dview.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              border: '1px solid #ccc',
              borderRadius: '8px',
              cursor: 'pointer',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            }}
          />
        </div>

      </Map>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box p={2} width={300}>
          {renderDrawerContent()}
        </Box>
      </Drawer>
    </>
  );
};

export default MapComponent;