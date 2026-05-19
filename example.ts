import ms, { parse, msCompact } from './src/index.ts';

// Format durations
let t = ms(1500)                 // "1.5µs"
let tms = ms(1_500_000)            // "1.50ms"
ms(90_000_000_000)       // "1m 30s"
ms(3_720_000_000_000)    // "1h 2m"
ms(-90_000_000_000)      // "-1m 30s"

// Compact format for logs/metrics
msCompact(90_000_000_000) // "1.50m"

// Parse strings back to nanoseconds
parse('1m 30s')          // 90000000
parse('2.5h')            // 9000000
parse('500ms')           // 500000
parse('-1m 30s')         // -90000000
function measure(){
let start = Date.now()
console.log(ms(300000))
console.log("time",ms(Date.now() - start))
}
measure()