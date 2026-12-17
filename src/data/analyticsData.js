export const kpiMetrics = [
  {
    id: 'total-projects',
    label: 'Total Projects',
    value: '12',
    change: '+20%',
    isPositive: true,
    subtext: 'vs last month',
    icon: 'Folder',
  },
  {
    id: 'models-generated',
    label: '3D Models Generated',
    value: '8',
    change: '+33%',
    isPositive: true,
    subtext: 'Single pass accuracy',
    icon: 'Box',
  },
  {
    id: 'videos-processed',
    label: 'Videos Processed',
    value: '15',
    change: '+25%',
    isPositive: true,
    subtext: '4K aerial feeds',
    icon: 'Video',
  },
  {
    id: 'avg-accuracy',
    label: 'Avg. Reconstruction Accuracy',
    value: '94.7%',
    change: '+2.3%',
    isPositive: true,
    subtext: 'Confidence rating',
    icon: 'Target',
  },
  {
    id: 'processing-time',
    label: 'Total Processing Time',
    value: '3.2',
    unit: 'hrs',
    change: '-18%',
    isPositive: true,
    subtext: 'Accelerated pipeline',
    icon: 'Clock',
  },
  {
    id: 'storage-used',
    label: 'Storage Used',
    value: '24.6',
    unit: 'GB',
    change: '+12%',
    isPositive: true,
    subtext: 'Of 500 GB allocated',
    icon: 'HardDrive',
  },
];

export const performanceDataMap = {
  '30 Days': [
    { date: 'Aug 10', accuracy: 91.5, processingTime: 18, successfulTime: 18, failedTime: 0 },
    { date: 'Aug 12', accuracy: 94.2, processingTime: 26, successfulTime: 26, failedTime: 0 },
    { date: 'Aug 14', accuracy: 94.8, processingTime: 20, successfulTime: 15, failedTime: 5 },
    { date: 'Aug 16', accuracy: 93.9, processingTime: 22, successfulTime: 22, failedTime: 0 },
    { date: 'Aug 18', accuracy: 95.5, processingTime: 28, successfulTime: 28, failedTime: 0 },
    { date: 'Aug 20', accuracy: 96.8, processingTime: 27, successfulTime: 20, failedTime: 7 },
    { date: 'Aug 22', accuracy: 98.4, processingTime: 30, successfulTime: 30, failedTime: 0 },
  ],
  '7 Days': [
    { date: 'Aug 17', accuracy: 93.8, processingTime: 21, successfulTime: 21, failedTime: 0 },
    { date: 'Aug 18', accuracy: 95.5, processingTime: 28, successfulTime: 28, failedTime: 0 },
    { date: 'Aug 19', accuracy: 96.1, processingTime: 24, successfulTime: 24, failedTime: 0 },
    { date: 'Aug 20', accuracy: 96.8, processingTime: 27, successfulTime: 20, failedTime: 7 },
    { date: 'Aug 21', accuracy: 97.5, processingTime: 25, successfulTime: 25, failedTime: 0 },
    { date: 'Aug 22', accuracy: 98.4, processingTime: 30, successfulTime: 30, failedTime: 0 },
    { date: 'Aug 23', accuracy: 98.9, processingTime: 22, successfulTime: 22, failedTime: 0 },
  ],
  '3 Months': [
    { date: 'Jun', accuracy: 89.2, processingTime: 38, successfulTime: 33, failedTime: 5 },
    { date: 'Jul', accuracy: 92.7, processingTime: 31, successfulTime: 28, failedTime: 3 },
    { date: 'Aug', accuracy: 95.4, processingTime: 24, successfulTime: 21, failedTime: 3 },
  ],
  'Custom': [
    { date: 'W1', accuracy: 93.1, processingTime: 22, successfulTime: 22, failedTime: 0 },
    { date: 'W2', accuracy: 94.6, processingTime: 19, successfulTime: 17, failedTime: 2 },
    { date: 'W3', accuracy: 96.2, processingTime: 25, successfulTime: 25, failedTime: 0 },
    { date: 'W4', accuracy: 97.8, processingTime: 16, successfulTime: 16, failedTime: 0 },
  ],
};

export const projectStatusList = [
  { name: 'Completed', count: 10, percentage: 64, color: 'text-emerald-400', hex: '#10b981' },
  { name: 'Processing', count: 3, percentage: 18, color: 'text-sky-400', hex: '#0284c7' },
  { name: 'Failed', count: 1, percentage: 8, color: 'text-rose-500', hex: '#ef4444' },
  { name: 'Queued', count: 1, percentage: 10, color: 'text-amber-400', hex: '#f59e0b' },
];

export const efficiencyComparison = {
  traditional: {
    flights: 3,
    flightDuration: '42 min',
    dataVolume: '18.4 GB',
    processingDuration: '31 min',
  },
  voxelFly: {
    flights: 1,
    flightDuration: '16 min',
    dataVolume: '7.2 GB',
    processingDuration: '18 min',
  },
  reductionPercentage: 62,
};

export const qualityMetrics = [
  { id: 'geo', title: 'Geometry', subtitle: 'Accuracy', percentage: 94.8, displayValue: '94.8%' },
  { id: 'georef', title: 'Georeferencing', subtitle: 'Accuracy', percentage: 96.1, displayValue: '96.1%' },
  { id: 'texture', title: 'Texture', subtitle: 'Quality', percentage: 91.3, displayValue: '91.3%' },
  { id: 'model', title: 'Model', subtitle: 'Completeness', percentage: 93.7, displayValue: '93.7%' },
  { id: 'camera', title: 'Camera', subtitle: 'Alignment', percentage: 97.2, displayValue: '97.2%' },
  { id: 'pointcloud', title: 'Point Cloud', subtitle: 'Density (pts/km²)', percentage: 88, displayValue: '12.6M', strokeColor: '#38bdf8' },
];

export const aiFeatureItems = [
  { name: 'Buildings', value: '1,842', percentage: 78, barColor: 'bg-blue-500' },
  { name: 'Roads', value: '326 km', percentage: 62, barColor: 'bg-cyan-400', glow: true },
  { name: 'Structures', value: '627', percentage: 45, barColor: 'bg-orange-400' },
  { name: 'Infrastructure', value: '912', percentage: 54, barColor: 'bg-teal-400' },
  { name: 'Terrain', value: '42.8 km²', percentage: 70, barColor: 'bg-amber-400' },
  { name: 'Vegetation', value: '8,421', percentage: 86, barColor: 'bg-emerald-400' },
];

export const droneTelemetryData = {
  callsign: 'AERO_UAV_04',
  status: 'Live Telemetry',
  batteryHealth: 94,
  linkQuality: 99.8,
  flightsCompleted: 27,
  totalDistanceKm: 143,
  totalFlightHours: 18.6,
  averageAltitudeM: 82,
  averageSpeedMs: 6.4,
  areaCoveredKm2: 218,
};

export const geographicLocations = [
  {
    id: 'campus-north',
    name: 'Campus_North',
    city: 'Dehradun',
    areaKm2: 4.8,
    accuracyPercent: 96.8,
    coordinates: { x: 48, y: 32, lat: 30.3165, lng: 78.0322 },
    polygonCoords: [[40, 30], [110, 20], [130, 70], [60, 80]],
    elevation: 640,
    pointCount: '18.4M pts',
    groundSamplingDistance: '1.4 cm/px',
    status: 'Completed',
  },
  {
    id: 'quarry-site',
    name: 'Quarry_Site',
    city: 'Haridwar',
    areaKm2: 7.2,
    accuracyPercent: 92.4,
    coordinates: { x: 74, y: 40, lat: 29.9457, lng: 78.1642 },
    polygonCoords: [[170, 40], [240, 30], [260, 80], [190, 95]],
    elevation: 315,
    pointCount: '26.8M pts',
    groundSamplingDistance: '1.8 cm/px',
    status: 'Completed',
  },
  {
    id: 'stadium-3d',
    name: 'Stadium_3D',
    city: 'Delhi',
    areaKm2: 3.1,
    accuracyPercent: 95.7,
    coordinates: { x: 38, y: 68, lat: 28.6139, lng: 77.209 },
    polygonCoords: [[50, 110], [120, 100], [135, 150], [70, 165]],
    elevation: 216,
    pointCount: '14.2M pts',
    groundSamplingDistance: '0.9 cm/px',
    status: 'Processing',
  },
  {
    id: 'construction-zone',
    name: 'Construction_Zone',
    city: 'Noida',
    areaKm2: 5.4,
    accuracyPercent: 93.2,
    coordinates: { x: 76, y: 76, lat: 28.5355, lng: 77.391 },
    polygonCoords: [[180, 120], [250, 110], [270, 160], [200, 175]],
    elevation: 200,
    pointCount: '21.0M pts',
    groundSamplingDistance: '1.2 cm/px',
    status: 'Completed',
  },
];

export const computeResourceMetrics = [
  { time: '10:00', gpu: 65, cpu: 42, ram: 58, storage: 76 },
  { time: '12:00', gpu: 82, cpu: 56, ram: 62, storage: 77 },
  { time: '14:00', gpu: 74, cpu: 46, ram: 63, storage: 77 },
  { time: '16:00', gpu: 88, cpu: 52, ram: 65, storage: 78 },
  { time: '18:00', gpu: 70, cpu: 45, ram: 64, storage: 78 },
  { time: '20:00', gpu: 72, cpu: 48, ram: 64, storage: 78 },
];

export const aiModelBenchmarks = [
  { task: 'Object Detection', accuracy: 97.2, iconName: 'Scan' },
  { task: 'Feature Extraction', accuracy: 95.8, iconName: 'Layers' },
  { task: 'Depth Estimation', accuracy: 93.6, iconName: 'BarChart' },
  { task: 'Camera Pose Estimation', accuracy: 96.4, iconName: 'Camera' },
  { task: '3D Reconstruction', accuracy: 94.8, iconName: 'Box' },
  { task: 'Semantic Classification', accuracy: 92.7, iconName: 'Tag' },
];

export const projectInstances = [
  {
    id: 1,
    name: 'Campus_North',
    location: 'Dehradun',
    area: '4.8 km²',
    accuracy: '96.8%',
    processingTime: '12 min',
    status: 'Completed',
    gsd: '1.4 cm/px',
    date: 'Today, 09:40',
  },
  {
    id: 2,
    name: 'Quarry_Site',
    location: 'Haridwar',
    area: '7.2 km²',
    accuracy: '92.4%',
    processingTime: '18 min',
    status: 'Completed',
    gsd: '1.8 cm/px',
    date: 'Today, 08:15',
  },
  {
    id: 3,
    name: 'Stadium_3D',
    location: 'Delhi',
    area: '3.1 km²',
    accuracy: '95.7%',
    processingTime: '14 min',
    status: 'Processing',
    gsd: '0.9 cm/px',
    date: 'In progress',
  },
  {
    id: 4,
    name: 'Construction_Zone',
    location: 'Noida',
    area: '5.4 km²',
    accuracy: '93.2%',
    processingTime: '16 min',
    status: 'Completed',
    gsd: '1.2 cm/px',
    date: 'Yesterday, 17:30',
  },
];

export const recentActivityFeed = [
  {
    id: 'act-1',
    title: 'Campus_North reconstruction completed',
    timestamp: '2 minutes ago',
    type: 'completed',
    indicatorColor: '#00f2fe',
  },
  {
    id: 'act-2',
    title: 'Stadium_3D accuracy analysis completed',
    timestamp: '15 minutes ago',
    type: 'analysis',
    indicatorColor: '#10b981',
  },
  {
    id: 'act-3',
    title: 'Quarry_Site exported as GLB',
    timestamp: '32 minutes ago',
    type: 'export',
    indicatorColor: '#38bdf8',
  },
  {
    id: 'act-4',
    title: 'Construction_Zone processing started',
    timestamp: '1 hour ago',
    type: 'processing',
    indicatorColor: '#f59e0b',
  },
];