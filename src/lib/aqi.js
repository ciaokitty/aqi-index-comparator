function calcAQI(pm, breakpoints) {
    for (let bp of breakpoints) {
        if (pm >= bp.pm_low && pm <= bp.pm_high) {
            return Math.round(
                (bp.aqi_high - bp.aqi_low) * (pm - bp.pm_low) / (bp.pm_high - bp.pm_low) + bp.aqi_low
            );
        }
    }
    return breakpoints[breakpoints.length - 1].aqi_high;
}

const US = [
    {pm_low:0, pm_high:9.0, aqi_low:0, aqi_high:50},
    {pm_low:9.1, pm_high:35.4, aqi_low:51, aqi_high:100},
    {pm_low:35.5, pm_high:55.4, aqi_low:101, aqi_high:150},
    {pm_low:55.5, pm_high:125.4, aqi_low:151, aqi_high:200},
    {pm_low:125.5, pm_high:225.4, aqi_low:201, aqi_high:300},
    {pm_low:225.5, pm_high:500.4, aqi_low:301, aqi_high:500},
];

const INDIA = [
    {pm_low:0, pm_high:30, aqi_low:0, aqi_high:50},
    {pm_low:31, pm_high:60, aqi_low:51, aqi_high:100},
    {pm_low:61, pm_high:90, aqi_low:101, aqi_high:200},
    {pm_low:91, pm_high:120, aqi_low:201, aqi_high:300},
    {pm_low:121, pm_high:250, aqi_low:301, aqi_high:400},
    {pm_low:251, pm_high:500, aqi_low:401, aqi_high:500},
];

const CHINA = [
    {pm_low:0, pm_high:35, aqi_low:0, aqi_high:50},
    {pm_low:35, pm_high:75, aqi_low:51, aqi_high:100},
    {pm_low:75, pm_high:115, aqi_low:101, aqi_high:150},
    {pm_low:115, pm_high:150, aqi_low:151, aqi_high:200},
    {pm_low:150, pm_high:250, aqi_low:201, aqi_high:300},
    {pm_low:250, pm_high:350, aqi_low:301, aqi_high:500},
];

const EU = [
    {pm_low:0, pm_high:5, aqi_low:0, aqi_high:50},
    {pm_low:6, pm_high:15, aqi_low:51, aqi_high:100},
    {pm_low:16, pm_high:50, aqi_low:101, aqi_high:150},
    {pm_low:51, pm_high:90, aqi_low:151, aqi_high:200},
    {pm_low:91, pm_high:140, aqi_low:201, aqi_high:300},
    {pm_low:141, pm_high:500, aqi_low:301, aqi_high:500},
];

export function calcAll(pm) {
    return {
        us: calcAQI(pm, US),
        india: calcAQI(pm, INDIA),
        china: calcAQI(pm, CHINA),
        eu: calcAQI(pm, EU)
    };
}
