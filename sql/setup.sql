-- MySQL dump 10.13  Distrib 8.0.41, for Win64 (x86_64)
--
-- Host: localhost    Database: chapmap
-- ------------------------------------------------------
-- Server version	8.0.41

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */
;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */
;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */
;
/*!50503 SET NAMES utf8mb4 */
;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */
;
/*!40103 SET TIME_ZONE='+00:00' */
;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */
;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */
;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */
;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */
;

--
-- Table structure for table `comment`
--

DROP TABLE IF EXISTS `comment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */
;
/*!50503 SET character_set_client = utf8mb4 */
;
CREATE TABLE `comment` (
    `CommentID` int NOT NULL AUTO_INCREMENT,
    `OriginalSubmission` tinyint(1) NOT NULL,
    `MarkerID` int DEFAULT NULL,
    `UserID` int DEFAULT NULL,
    `Comment` text,
    `CreatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`CommentID`),
    KEY `MarkerID` (`MarkerID`),
    KEY `UserID` (`UserID`),
    CONSTRAINT `comment_ibfk_1` FOREIGN KEY (`MarkerID`) REFERENCES `marker` (`MarkerID`),
    CONSTRAINT `comment_ibfk_2` FOREIGN KEY (`UserID`) REFERENCES `user` (`UserID`)
) ENGINE = InnoDB AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */
;

--
-- Dumping data for table `comment`
--

LOCK TABLES `comment` WRITE;
/*!40000 ALTER TABLE `comment` DISABLE KEYS */
;
INSERT INTO
    `comment`
VALUES (
        1,
        1,
        1,
        3,
        'Handicap door opener, useful because of high traffic and heavy door',
        '2025-04-24 02:58:02'
    ),
    (
        2,
        0,
        1,
        4,
        'Useful!',
        '2025-04-24 02:59:54'
    ),
    (
        3,
        0,
        2,
        4,
        'What is the issue?',
        '2025-04-24 03:02:18'
    );
/*!40000 ALTER TABLE `comment` ENABLE KEYS */
;
UNLOCK TABLES;

--
-- Table structure for table `marker`
--

DROP TABLE IF EXISTS `marker`;
/*!40101 SET @saved_cs_client     = @@character_set_client */
;
/*!50503 SET character_set_client = utf8mb4 */
;
CREATE TABLE `marker` (
    `MarkerID` int NOT NULL AUTO_INCREMENT,
    `UserID` int NOT NULL,
    `Latitude` double(9, 6) NOT NULL,
    `Longitude` double(9, 6) NOT NULL,
    `CreatedAt` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
    `Description` text,
    `Status` tinyint(1) NOT NULL,
    `TypeID` int DEFAULT NULL,
    `SiteID` int DEFAULT NULL,
    PRIMARY KEY (`MarkerID`),
    KEY `UserID` (`UserID`),
    KEY `fk_markertype` (`TypeID`),
    KEY `fk_siteid` (`SiteID`),
    CONSTRAINT `fk_markertype` FOREIGN KEY (`TypeID`) REFERENCES `markertype` (`TypeID`),
    CONSTRAINT `fk_siteid` FOREIGN KEY (`SiteID`) REFERENCES `site` (`SiteID`),
    CONSTRAINT `marker_ibfk_1` FOREIGN KEY (`UserID`) REFERENCES `user` (`UserID`)
) ENGINE = InnoDB AUTO_INCREMENT = 16 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */
;

--
-- Dumping data for table `marker`
--

LOCK TABLES `marker` WRITE;
/*!40000 ALTER TABLE `marker` DISABLE KEYS */
;
INSERT INTO
    `marker`
VALUES (
        1,
        3,
        33.793400,
        -117.850200,
        '2025-04-24 01:22:46',
        'Handicap door opener in front of Keck building',
        1,
        2,
        3
    ),
    (
        2,
        2,
        33.793000,
        -117.851700,
        '2025-04-24 01:25:26',
        NULL,
        0,
        1,
        4
    ),
    (
        3,
        4,
        33.797400,
        -117.849300,
        '2025-04-24 01:29:39',
        'Stairs with no ramp or elevator',
        1,
        1,
        5
    ),
    (
        4,
        2,
        33.745500,
        -117.826500,
        '2025-05-03 23:22:50',
        'testing testing 123',
        1,
        2,
        2
    ),
    (
        7,
        2,
        33.793913,
        -117.850816,
        '2025-05-05 01:39:50',
        'test',
        0,
        2,
        2
    ),
    (
        8,
        2,
        33.791897,
        -117.858423,
        '2025-05-05 01:40:19',
        'test2',
        0,
        2,
        2
    ),
    (
        12,
        2,
        33.793403,
        -117.851242,
        '2025-05-06 05:13:30',
        'issue',
        0,
        2,
        2
    );
/*!40000 ALTER TABLE `marker` ENABLE KEYS */
;
UNLOCK TABLES;

--
-- Table structure for table `markertype`
--

DROP TABLE IF EXISTS `markertype`;
/*!40101 SET @saved_cs_client     = @@character_set_client */
;
/*!50503 SET character_set_client = utf8mb4 */
;
CREATE TABLE `markertype` (
    `TypeID` int NOT NULL AUTO_INCREMENT,
    `Type` varchar(40) DEFAULT NULL,
    PRIMARY KEY (`TypeID`)
) ENGINE = InnoDB AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */
;

--
-- Dumping data for table `markertype`
--

LOCK TABLES `markertype` WRITE;
/*!40000 ALTER TABLE `markertype` DISABLE KEYS */
;
INSERT INTO
    `markertype`
VALUES (1, 'Hazard'),
    (2, 'Feature'),
    (3, 'Event');
/*!40000 ALTER TABLE `markertype` ENABLE KEYS */
;
UNLOCK TABLES;

--
-- Table structure for table `reaction`
--

DROP TABLE IF EXISTS `reaction`;
/*!40101 SET @saved_cs_client     = @@character_set_client */
;
/*!50503 SET character_set_client = utf8mb4 */
;
CREATE TABLE `reaction` (
    `ReactionID` int NOT NULL AUTO_INCREMENT,
    `Type` enum('Upvote', 'Downvote') DEFAULT NULL,
    `CommentID` int DEFAULT NULL,
    `MarkerID` int DEFAULT NULL,
    `UserID` int DEFAULT NULL,
    PRIMARY KEY (`ReactionID`),
    KEY `CommentID` (`CommentID`),
    KEY `MarkerID` (`MarkerID`),
    KEY `UserID` (`UserID`),
    CONSTRAINT `reaction_ibfk_1` FOREIGN KEY (`CommentID`) REFERENCES `comment` (`CommentID`),
    CONSTRAINT `reaction_ibfk_2` FOREIGN KEY (`MarkerID`) REFERENCES `marker` (`MarkerID`),
    CONSTRAINT `reaction_ibfk_3` FOREIGN KEY (`UserID`) REFERENCES `user` (`UserID`)
) ENGINE = InnoDB AUTO_INCREMENT = 4 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */
;

--
-- Dumping data for table `reaction`
--

LOCK TABLES `reaction` WRITE;
/*!40000 ALTER TABLE `reaction` DISABLE KEYS */
;
INSERT INTO
    `reaction`
VALUES (1, 'Upvote', NULL, 3, 2),
    (2, 'Downvote', NULL, 2, 4),
    (3, 'Upvote', 3, 2, 3);
/*!40000 ALTER TABLE `reaction` ENABLE KEYS */
;
UNLOCK TABLES;

--
-- Table structure for table `site`
--

DROP TABLE IF EXISTS `site`;
/*!40101 SET @saved_cs_client     = @@character_set_client */
;
/*!50503 SET character_set_client = utf8mb4 */
;
CREATE TABLE `site` (
    `SiteID` int NOT NULL AUTO_INCREMENT,
    `Name` varchar(128) DEFAULT NULL,
    `Floor` int DEFAULT NULL,
    `Type` varchar(40) DEFAULT NULL,
    `Description` text,
    `Class` varchar(40) DEFAULT NULL,
    `IsBuilding` tinyint(1) DEFAULT NULL,
    PRIMARY KEY (`SiteID`)
) ENGINE = InnoDB AUTO_INCREMENT = 148 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */
;

--
-- Dumping data for table `site`
--

LOCK TABLES `site` WRITE;
/*!40000 ALTER TABLE `site` DISABLE KEYS */
;
INSERT INTO
    `site`
VALUES (
        2,
        'Wilson Field',
        NULL,
        'american_football',
        NULL,
        'pitch',
        0
    ),
    (
        3,
        'Keck Center for Science and Engineering',
        1,
        'university',
        NULL,
        'school',
        1
    ),
    (
        4,
        'Attallah Piazza',
        NULL,
        'university',
        'Fahmy Attallah, Ph.D. Piazza is centrally located between the Leatherby Libraries, Beckman Hall and Wilkinson Hall and provides the Chapman University community with a central gathering place for events, performances and daily interaction. The Attallah Piazza draws upon the heritage of the great piazzas of Italy that similarly serve as focal points for their cities and is anchored by the dramatic Marion Halfacre Fountain. The fountain, which resembles an ancient Neolithic stone circle rising in the middle of the spiraling pavement, is a visual symbolization of the “Four Pillars” of a Chapman education: intellectual, physical, social and spiritual. Each pillar is inscribed with the words of Fahmy Attallah from his book, Beauty of Being.',
        'school',
        0
    ),
    (
        5,
        'Morlan Hall',
        1,
        'university',
        NULL,
        'school',
        1
    ),
    (
        6,
        'Anderson Athletics Complex',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        7,
        'Anderson Tennis Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        8,
        'Argyros Forum',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        9,
        'Becket Building',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        10,
        'Beckman Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        11,
        'Bertea Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        12,
        'Bhathal Student Services Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        13,
        'Career and Professional Development',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        14,
        'Center for Creative and Cultural Industries',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        15,
        'Center for Global Education',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        16,
        'Chapman Studios West',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        17,
        'Community Relations',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        18,
        'Cortese Elder Law Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        19,
        'Crean Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        20,
        'Cypress Street Schoolhouse',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        21,
        'DeMille Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        22,
        'Digital Media Arts Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        23,
        'Doti Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        24,
        'Earl Babbie Research Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        25,
        'Elliott Alumni House',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        26,
        'Emergency Management - Fire and Life Safety',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        27,
        'Entertainment Technology Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        28,
        'Event Operations',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        29,
        'Fish Interfaith Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        30,
        'Hashinger Science Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        31,
        'Hilbert Museum of California Art',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        32,
        'Hutton Sports Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        33,
        'Institute for Earth, Computing, Human and Observing',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        34,
        'Institute for Interdisciplinary Brain and Behavioral Sciences',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        35,
        'Institute for the Study of Religion, Economics and Society',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        36,
        'Institutional Research & Decision Support (IRADS)',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        37,
        'Irvine Lecture Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        38,
        'Keck Center for Science and Engineering',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        39,
        'Kennedy Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        40,
        'Knott Studios',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        41,
        'Leatherby Center for Entrepreneurship and Business Ethics',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        42,
        'Leatherby Libraries',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        43,
        'Legal Affairs',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        44,
        'Memorial Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        45,
        'Military and Veterans Law Institute',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        46,
        'Moulton Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        47,
        'Musco Center for the Arts',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        48,
        'Office of Institutional Compliance and Internal Audit',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        49,
        'Oliphant Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        50,
        'Parking and Transportation',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        51,
        'President Emeritus Office',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        52,
        'Public Safety',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        53,
        'Reeves Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        54,
        'Risk Management and Environmental Health and Safety',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        55,
        'Roosevelt Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        56,
        'Smith Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        57,
        'Student Health Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        58,
        'Student Psychological Counseling Services',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        59,
        'The Packing House at Chapman',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        60,
        'Thompson Policy Institute',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        61,
        'Ticketing Services',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        62,
        'University Advancement',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        63,
        'Veterans Resource Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        64,
        'Von Neumann Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        65,
        'Waltmar Foundation',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        66,
        'Waltmar Theater',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        67,
        'Wilkinson Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        68,
        '611 West Palm',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        69,
        '625 West Palm',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        70,
        '633 West Palm',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        71,
        '635 West Palm',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        72,
        'Aitken Arts Plaza',
        NULL,
        NULL,
        NULL,
        NULL,
        0
    ),
    (
        73,
        'Argyros Global Citizens Plaza',
        NULL,
        NULL,
        NULL,
        NULL,
        0
    ),
    (
        74,
        'Attallah Piazza',
        NULL,
        NULL,
        NULL,
        NULL,
        0
    ),
    (
        75,
        'Bert C. Williams Mall',
        NULL,
        NULL,
        NULL,
        NULL,
        0
    ),
    (
        76,
        'Chapman Plaza',
        NULL,
        NULL,
        NULL,
        NULL,
        0
    ),
    (
        77,
        'Escalette Plaza',
        NULL,
        NULL,
        NULL,
        NULL,
        0
    ),
    (
        78,
        'Liberty Plaza',
        NULL,
        NULL,
        NULL,
        NULL,
        0
    ),
    (
        79,
        'Lindquist Arts Esplande',
        NULL,
        NULL,
        NULL,
        NULL,
        0
    ),
    (
        80,
        'McCardle Plaza',
        NULL,
        NULL,
        NULL,
        NULL,
        0
    ),
    (
        81,
        'Panther Plaza',
        NULL,
        NULL,
        NULL,
        NULL,
        0
    ),
    (
        82,
        'Chapman Grand',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        83,
        'Chapman Court',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        84,
        'Davis Community Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        85,
        'Davis Apartments',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        86,
        'Glass Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        87,
        'Harris Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        88,
        'Henley Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        89,
        'Morlan Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        90,
        'North Morlan Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        91,
        'Panther Village',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        92,
        'Sandhu Conference Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        93,
        'Sandhu Residence Center',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        94,
        'South Morlan Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        95,
        'The K Residence Hall',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        96,
        'The Local',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        97,
        'University House',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        98,
        'Villas at Panther Village',
        1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        99,
        'Argyros Forum',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        100,
        'Argyros Forum',
        3,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        101,
        'Beckman Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        102,
        'Beckman Hall',
        3,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        103,
        'Beckman Hall',
        4,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        104,
        'Bertea Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        105,
        'Bhathal Student Services Center',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        106,
        'Center for Creative and Cultural Industries',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        107,
        'Crean Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        108,
        'DeMille Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        109,
        'Doti Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        110,
        'Hashinger Science Center',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        111,
        'Hashinger Science Center',
        3,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        112,
        'Hashinger Science Center',
        4,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        113,
        'Keck Center for Science and Engineering',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        114,
        'Keck Center for Science and Engineering',
        3,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        115,
        'Kennedy Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        116,
        'Knott Studios',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        117,
        'Leatherby Libraries',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        118,
        'Leatherby Libraries',
        3,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        119,
        'Leatherby Libraries',
        4,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        120,
        'Memorial Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        121,
        'Oliphant Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        122,
        'Reeves Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        123,
        'Roosevelt Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        124,
        'Smith Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        125,
        'Wilkinson Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        126,
        'Musco Center for the Arts',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        127,
        'Musco Center for the Arts',
        3,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        128,
        'Waltmar Theater',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        129,
        'Glass Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        130,
        'Glass Hall',
        3,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        131,
        'Glass Hall',
        4,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        132,
        'Henley Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        133,
        'Henley Hall',
        3,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        134,
        'Henley Hall',
        4,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        135,
        'Pralle-Sodaro Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        136,
        'Pralle-Sodaro Hall',
        3,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        137,
        'Pralle-Sodaro Hall',
        4,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        138,
        'Sandhu Residence and Conference Center',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        139,
        'Sandhu Residence and Conference Center',
        3,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        140,
        'Sandhu Residence and Conference Center',
        4,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        141,
        'Morlan Hall',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        142,
        'Morlan Hall',
        3,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        143,
        'Davis Apartments',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        144,
        'Harris Apartments',
        2,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        145,
        'Henley Hall',
        -1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        146,
        'Leatherby Libraries',
        -1,
        NULL,
        NULL,
        NULL,
        1
    ),
    (
        147,
        'Hashinger Science Center',
        -1,
        NULL,
        NULL,
        NULL,
        1
    );
/*!40000 ALTER TABLE `site` ENABLE KEYS */
;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */
;
/*!50503 SET character_set_client = utf8mb4 */
;
CREATE TABLE `user` (
    `UserID` int NOT NULL AUTO_INCREMENT,
    `Name` varchar(40) NOT NULL,
    `Email` varchar(320) NOT NULL,
    `CreatedAt` timestamp NULL DEFAULT(now()),
    PRIMARY KEY (`UserID`)
) ENGINE = InnoDB AUTO_INCREMENT = 6 DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */
;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */
;
INSERT INTO
    `user`
VALUES (
        2,
        'John',
        'johnsmith@gmail.com',
        '2025-04-22 22:39:11'
    ),
    (
        3,
        'Ashley',
        'ashley1@yahoo.com',
        '2025-04-22 22:39:54'
    ),
    (
        4,
        'Jake',
        'jakeballer@outlook.com',
        '2025-04-22 22:41:55'
    );
/*!40000 ALTER TABLE `user` ENABLE KEYS */
;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */
;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */
;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */
;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */
;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */
;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */
;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */
;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */
;

-- Dump completed on 2025-05-07 16:14:28