function generateRadarChart(labels, customOptions = {}) {
    const { Chart, registerables } = require('chart.js');
    Chart.register(...registerables);

    const { createCanvas } = require('canvas');
    const canvas = createCanvas(
        Number(customOptions.width) || 1200,
        Number(customOptions.height) || 1200,
        'svg'
    );
    const ctx = canvas.getContext('2d');

    // Default color palette for datasets
    const defaultColors = [
        { bg: 'rgba(54, 162, 235, 0.18)', border: 'rgba(54, 162, 235, 0.85)' },
        { bg: 'rgba(255, 99, 132, 0.18)', border: 'rgba(255, 99, 132, 0.85)' },
        { bg: 'rgba(255, 206, 86, 0.18)', border: 'rgba(255, 206, 86, 0.85)' },
        { bg: 'rgba(75, 192, 192, 0.18)', border: 'rgba(75, 192, 192, 0.85)' },
        { bg: 'rgba(153, 102, 255, 0.18)', border: 'rgba(153, 102, 255, 0.85)' },
        { bg: 'rgba(255, 159, 64, 0.18)', border: 'rgba(255, 159, 64, 0.85)' }
    ];

    // Helper to apply point and dataset styling
    function applyDatasetStyle(ds, idx) {
        const colorIdx = idx % defaultColors.length;
        return {
            ...ds,
            backgroundColor: ds.backgroundColor || customOptions.backgroundColor || defaultColors[colorIdx].bg,
            borderColor: ds.borderColor || customOptions.borderColor || defaultColors[colorIdx].border,
            borderWidth: ds.borderWidth !== undefined ? Number(ds.borderWidth) : (customOptions.borderWidth ? Number(customOptions.borderWidth) : 4),
            pointBackgroundColor: ds.pointBackgroundColor || customOptions.pointBackgroundColor || '#fff',
            pointBorderColor: ds.pointBorderColor || customOptions.pointBorderColor || defaultColors[colorIdx].border,
            pointRadius: ds.pointRadius !== undefined ? Number(ds.pointRadius) : (customOptions.pointRadius ? Number(customOptions.pointRadius) : 10),
            pointHoverRadius: ds.pointHoverRadius !== undefined ? Number(ds.pointHoverRadius) : (customOptions.pointHoverRadius ? Number(customOptions.pointHoverRadius) : 14),
            pointBorderWidth: ds.pointBorderWidth !== undefined ? Number(ds.pointBorderWidth) : (customOptions.pointBorderWidth ? Number(customOptions.pointBorderWidth) : 4),
            fill: ds.fill !== undefined ? ds.fill : true,
            tension: ds.tension !== undefined ? Number(ds.tension) : (customOptions.tension !== undefined ? Number(customOptions.tension) : 0.0)
        };
    }

    // Use datasets if provided, otherwise use single dataset from data
    let datasets;
    if (customOptions.datasets) {
        try {
            const rawDatasets = JSON.parse(customOptions.datasets);
            datasets = Array.isArray(rawDatasets)
                ? rawDatasets.map((ds, idx) => applyDatasetStyle(ds, idx))
                : [];
        } catch {
            datasets = [];
        }
    } else {
        datasets = [applyDatasetStyle({
            label: customOptions.datasetLabel || '',
            data: customOptions.data
        }, 0)];
    }

    // Auto min/max if not provided (use all data from all datasets if available)
    let allData = [];
    if (datasets.length > 0) {
        datasets.forEach(ds => {
            if (Array.isArray(ds.data)) allData = allData.concat(ds.data);
        });
    } else {
        allData = data;
    }
    const dataMin = Math.min(0, ...allData);
    const dataMax = Math.max(...allData);

    const min = customOptions.min !== undefined
        ? Number(customOptions.min)
        : Math.floor(dataMin);

    const max = customOptions.max !== undefined
        ? Number(customOptions.max)
        : Math.ceil(dataMax);

    // Show legend if multiple datasets or any label present
    const showLegend = datasets.length > 1 || (datasets.length === 1 && datasets[0].label);

    // Modern, clean, and tidy default chart options
    const defaultOptions = {
        responsive: false,
        maintainAspectRatio: false,
        layout: {
            padding: 40
        },
        scales: {
            r: {
                min,
                max,
                ticks: {
                    stepSize: customOptions.stepSize ? Number(customOptions.stepSize) : Math.ceil((max - min) / 5),
                    color: customOptions.ticksColor || '#6b7280',
                    font: {
                        family: customOptions.ticksFontFamily || 'Segoe UI, Arial, sans-serif',
                        size: customOptions.ticksFontSize ? Number(customOptions.ticksFontSize) : 24,
                        weight: customOptions.ticksFontWeight || '500'
                    }
                },
                grid: {
                    color: customOptions.gridColor || 'rgba(100,116,139,0.12)',
                    circular: true,
                    lineWidth: customOptions.gridLineWidth ? Number(customOptions.gridLineWidth) : 2
                },
                angleLines: {
                    color: customOptions.angleLineColor || 'rgba(54, 162, 235, 0.10)',
                    lineWidth: customOptions.angleLineWidth ? Number(customOptions.angleLineWidth) : 2
                },
                pointLabels: {
                    color: customOptions.pointLabelColor || '#222',
                    font: {
                        family: customOptions.pointLabelFontFamily || 'Segoe UI, Arial, sans-serif',
                        size: customOptions.pointLabelFontSize ? Number(customOptions.pointLabelFontSize) : 32,
                        weight: customOptions.pointLabelFontWeight || '600'
                    }
                }
            }
        },
        plugins: {
            legend: {
                display: showLegend,
                labels: {
                    color: customOptions.legendColor || '#222',
                    font: {
                        family: customOptions.legendFontFamily || 'Segoe UI, Arial, sans-serif',
                        size: customOptions.legendFontSize ? Number(customOptions.legendFontSize) : 28,
                        weight: customOptions.legendFontWeight || '600'
                    },
                    boxWidth: 40,
                    boxHeight: 20,
                    padding: 20
                }
            },
            tooltip: {
                enabled: true,
                backgroundColor: customOptions.tooltipBgColor || 'rgba(54, 162, 235, 0.92)',
                titleColor: customOptions.tooltipTitleColor || '#fff',
                bodyColor: customOptions.tooltipBodyColor || '#fff',
                borderColor: customOptions.tooltipBorderColor || '#fff',
                borderWidth: customOptions.tooltipBorderWidth ? Number(customOptions.tooltipBorderWidth) : 2,
                titleFont: {
                    family: customOptions.tooltipTitleFontFamily || 'Segoe UI, Arial, sans-serif',
                    size: customOptions.tooltipTitleFontSize ? Number(customOptions.tooltipTitleFontSize) : 24,
                    weight: customOptions.tooltipTitleFontWeight || 'bold'
                },
                bodyFont: {
                    family: customOptions.tooltipBodyFontFamily || 'Segoe UI, Arial, sans-serif',
                    size: customOptions.tooltipBodyFontSize ? Number(customOptions.tooltipBodyFontSize) : 20
                }
            },
            title: customOptions.title
                ? {
                    display: true,
                    text: customOptions.title,
                    color: customOptions.titleColor || '#222',
                    font: {
                        family: customOptions.titleFontFamily || 'Segoe UI, Arial, sans-serif',
                        size: customOptions.titleFontSize ? Number(customOptions.titleFontSize) : 40,
                        weight: customOptions.titleFontWeight || '700'
                    },
                    padding: { top: 20, bottom: 30 }
                }
                : { display: false }
        }
    };

    const chart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: datasets
        },
        options: defaultOptions
    });

    chart.update();

    return canvas.toBuffer('image/svg+xml');
}

module.exports = { generateRadarChart };