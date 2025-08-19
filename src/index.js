const express = require('express');
const { generateRadarChart } = require('./charts/radarChart');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/generate-radar-chart', async (req, res) => {
    const { labels, ...customOptions } = req.query;

    if (!labels) {
        return res.status(400).send('Missing required parameter: labels');
    }

    const labelsArray = labels.split(',');

    try {
        const chartImage = await generateRadarChart(labelsArray, customOptions);
        res.set('Content-Type', 'image/svg+xml');
        res.send(chartImage);
    } catch (error) {
        res.status(500).send(`Error generating chart: ${error.message}`);
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});