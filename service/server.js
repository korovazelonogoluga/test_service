const express = require('express');
const axios = require('axios');
const mongoose = require('mongoose');

// Use environment variables for configuration
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
const OPEN_LIBRARY_API_URL = 'https://openlibrary.org';

// Initialize the Express app
const app = express();
app.use(express.json());

// --- Database Connection ---
// Establish a connection to MongoDB using the URI from environment variables
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Successfully connected to MongoDB'))
  .catch(err => console.error('Error connecting to MongoDB:', err));

// Define a simple Mongoose schema and model for storing book searches
const SearchSchema = new mongoose.Schema({
  query: String,
  timestamp: { type: Date, default: Date.now },
});
const Search = mongoose.model('Search', SearchSchema);

// --- Routes ---

/**
 * @api {get} /health Check API health
 * @apiName HealthCheck
 * @apiGroup System
 * @apiSuccess {String} status API is running.
 */
app.get('/health', (req, res) => {
  res.status(200).send('API is running.');
});

/**
 * @api {get} /api/search Search for books on Open Library
 * @apiName SearchBooks
 * @apiGroup Books
 *
 * @apiParam {String} q The search query string.
 *
 * @apiSuccess {Object[]} books List of books matching the query.
 * @apiError {String} error An error message if the proxy fails.
 */
app.get('/api/search', async (req, res) => {
  const { q } = req.query;

  // Validate the query parameter
  if (!q) {
    return res.status(400).json({ error: 'Query parameter "q" is required.' });
  }

  console.log(`Received search query for: "${q}"`);

  try {
    // --- Proxy the Open Library API request ---
    const response = await axios.get(`${OPEN_LIBRARY_API_URL}/search.json`, {
      params: { q },
    });

    // Store the search query in the database
    const newSearch = new Search({ query: q });
    await newSearch.save();
    console.log(`Saved search query "${q}" to database.`);

    // Return the data from the proxied API
    res.json(response.data);
  } catch (error) {
    console.error('Error proxing API or saving to DB:', error.message);
    res.status(500).json({ error: 'Failed to retrieve data from Open Library API or save to database.' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

