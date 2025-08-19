# Chart Generator

This project is a simple chart generator that creates radar charts using Chart.js and serves them as PNG images through an Express server.

## Project Structure

```
chart-generator
├── src
│   ├── index.js          # Entry point of the application
│   ├── charts
│   │   └── radarChart.js # Function to generate radar charts
│   └── utils
│       └── imageUtils.js # Utility functions for image processing
├── package.json          # NPM configuration file
└── README.md             # Project documentation
```

## Installation

1. Clone the repository:

   ```
   git clone https://github.com/yourusername/chart-generator.git
   cd chart-generator
   ```

2. Install the dependencies:

   ```
   npm install
   ```

## Usage

To start the server, run:

```
npm start
```

The server will listen for GET requests at the following endpoint:

```
GET /generate-radar-chart?labels=Label1,Label2,Label3&data=10,20,30
```

### Parameters

- `labels`: Comma-separated string of labels for the radar chart.
- `data`: Comma-separated string of data points (optional if `datasets` is provided).
- `title`: (optional) Chart title.
- `datasets`: (optional) URL-encoded JSON array for multiple datasets. Example: `[{"label":"A","data":[10,20,30]},{"label":"B","data":[15,25,35]}]`
- Any Chart.js dataset or style option can be passed as a query parameter to override defaults (e.g. `backgroundColor`, `borderColor`, `pointRadius`, `min`, `max`, `tension`, etc).

### Examples

**Single dataset:**

```
/generate-radar-chart?labels=Speed,Power,Skill&data=80,90,70&title=Player+Stats
```

**Multiple datasets:**

```
/generate-radar-chart?labels=Speed,Power,Skill&datasets=%5B%7B%22label%22%3A%22Player+1%22%2C%22data%22%3A%5B80%2C90%2C70%5D%7D%2C%7B%22label%22%3A%22Player+2%22%2C%22data%22%3A%5B60%2C85%2C95%5D%7D%5D&title=Comparison
```

*(The `datasets` parameter above is a URL-encoded JSON array.)*

**Custom style:**

```
/generate-radar-chart?labels=A,B,C&data=10,20,30&backgroundColor=rgba(255,99,132,0.2)&borderColor=rgba(255,99,132,1)&pointRadius=15
```

The
