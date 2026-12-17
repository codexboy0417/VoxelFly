// Types for Analytics Dashboard
// Defined using JSDoc for editor autocompletion in JavaScript projects.

/** @typedef {'7 Days' | '30 Days' | '3 Months' | 'Custom'} TimeRange */

/**
 * @typedef {Object} KpiMetric
 * @property {string} id
 * @property {string} label
 * @property {string} value
 * @property {string} [unit]
 * @property {string} change
 * @property {boolean} isPositive
 * @property {string} subtext
 * @property {string} icon
 */

/**
 * @typedef {Object} PerformanceDataPoint
 * @property {string} date
 * @property {number} accuracy
 * @property {number} processingTime
 * @property {number} successfulTime
 * @property {number} failedTime
 */

/**
 * @typedef {Object} StatusDistribution
 * @property {string} name
 * @property {number} count
 * @property {number} percentage
 * @property {string} color
 * @property {string} hex
 */

/**
 * @typedef {Object} EfficiencyComparison
 * @property {{ flights: number, flightDuration: string, dataVolume: string, processingDuration: string }} traditional
 * @property {{ flights: number, flightDuration: string, dataVolume: string, processingDuration: string }} voxelFly
 * @property {number} reductionPercentage
 */

/**
 * @typedef {Object} QualityMetric
 * @property {string} id
 * @property {string} title
 * @property {string} subtitle
 * @property {number} percentage
 * @property {string} displayValue
 * @property {string} [strokeColor]
 */

/**
 * @typedef {Object} AiFeatureItem
 * @property {string} name
 * @property {string} value
 * @property {number} percentage
 * @property {string} barColor
 * @property {boolean} [glow]
 */

/**
 * @typedef {Object} DroneTelemetry
 * @property {string} callsign
 * @property {string} status
 * @property {number} batteryHealth
 * @property {number} linkQuality
 * @property {number} flightsCompleted
 * @property {number} totalDistanceKm
 * @property {number} totalFlightHours
 * @property {number} averageAltitudeM
 * @property {number} averageSpeedMs
 * @property {number} areaCoveredKm2
 */

/**
 * @typedef {Object} GeographicLocation
 * @property {string} id
 * @property {string} name
 * @property {string} city
 * @property {number} areaKm2
 * @property {number} accuracyPercent
 * @property {{ x: number, y: number, lat: number, lng: number }} coordinates
 * @property {number[][]} polygonCoords
 * @property {number} elevation
 * @property {string} pointCount
 * @property {string} groundSamplingDistance
 * @property {'Completed' | 'Processing' | 'Queued' | 'Failed'} status
 */

/**
 * @typedef {Object} ComputeMetric
 * @property {string} time
 * @property {number} gpu
 * @property {number} cpu
 * @property {number} ram
 * @property {number} storage
 */

/**
 * @typedef {Object} AiModelBenchmark
 * @property {string} task
 * @property {number} accuracy
 * @property {string} iconName
 */

/**
 * @typedef {Object} ProjectInstance
 * @property {number} id
 * @property {string} name
 * @property {string} location
 * @property {string} area
 * @property {string} accuracy
 * @property {string} processingTime
 * @property {'Completed' | 'Processing' | 'Queued' | 'Failed'} status
 * @property {string} [gsd]
 * @property {string} [date]
 */

/**
 * @typedef {Object} ActivityEvent
 * @property {string} id
 * @property {string} title
 * @property {string} timestamp
 * @property {'completed' | 'analysis' | 'export' | 'processing'} type
 * @property {string} indicatorColor
 */