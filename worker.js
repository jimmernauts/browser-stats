export default {
  async fetch(request, env) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Browser Dimensions</title>
    <style>
        :root {
            --bg: #0f1115;
            --text: #e0e0e0;
            --accent: #3a86ff;
            --card: #161b22;
        }
        body {
            background-color: var(--bg);
            color: var(--text);
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
        }
        h1 {
            font-weight: 800;
            margin-bottom: 2rem;
            background: linear-gradient(45deg, #3a86ff, #8338ec);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
            width: 90%;
            max-width: 800px;
        }
        .card {
            background-color: var(--card);
            padding: 1.5rem;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transition: transform 0.2s;
            border: 1px solid #30363d;
        }
        .card:hover {
            transform: translateY(-5px);
            border-color: var(--accent);
        }
        .label {
            font-size: 0.85rem;
            color: #8b949e;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: 0.5rem;
        }
        .value {
            font-size: 1.5rem;
            font-weight: 600;
            font-variant-numeric: tabular-nums;
        }
        .unit {
            font-size: 0.9rem;
            color: #8b949e;
            margin-left: 2px;
        }
    </style>
</head>
<body>

    <h1>Browser Stats</h1>

    <div class="grid">
        <div class="card">
            <div class="label">Viewport Size</div>
            <div class="value"><span id="vw">0</span> &times; <span id="vh">0</span><span class="unit">px</span></div>
        </div>
        
        <div class="card">
            <div class="label">Total Screen</div>
            <div class="value"><span id="sw">0</span> &times; <span id="sh">0</span><span class="unit">px</span></div>
        </div>

        <div class="card">
            <div class="label">Window Outer</div>
            <div class="value"><span id="ow">0</span> &times; <span id="oh">0</span><span class="unit">px</span></div>
        </div>

        <div class="card">
            <div class="label">Pixel Ratio</div>
            <div class="value" id="dpr">1</div>
        </div>

        <div class="card">
            <div class="label">Aspect Ratio</div>
            <div class="value" id="ar">0:0</div>
        </div>
        
        <div class="card" style="grid-column: 1 / -1;">
            <div class="label">User Agent</div>
            <div class="value" id="ua" style="font-size: 0.9rem; font-family: monospace; line-height: 1.4;"></div>
        </div>
    </div>

    <script>
        function gcd(a, b) {
            return b === 0 ? a : gcd(b, a % b);
        }

        function getCommonRatio(width, height) {
            const ratio = width / height;
            const commonRatios = [
                { name: "21:9", value: 21/9 },
                { name: "19.5:9", value: 19.5/9 },
                { name: "18:9", value: 18/9 },
                { name: "16:10", value: 16/10 },
                { name: "16:9", value: 16/9 },
                { name: "4:3", value: 4/3 },
                { name: "1:1", value: 1/1 },
                { name: "3:4", value: 3/4 },
                { name: "9:16", value: 9/16 },
                { name: "9:18", value: 9/18 },
                { name: "9:19.5", value: 9/19.5 },
                { name: "9:21", value: 9/21 }
            ];

            let closest = commonRatios[0];
            let minDiff = Math.abs(ratio - closest.value);

            for (let i = 1; i < commonRatios.length; i++) {
                const diff = Math.abs(ratio - commonRatios[i].value);
                if (diff < minDiff) {
                    minDiff = diff;
                    closest = commonRatios[i];
                }
            }

            // If the closest match is within 5% error, use the common name
            if (minDiff / ratio < 0.05) {
                return closest.name;
            }

            // Fallback to exact ratio
            const common = gcd(width, height);
            return (width / common) + ":" + (height / common);
        }

        function updateStats() {
            document.getElementById('vw').textContent = window.innerWidth;
            document.getElementById('vh').textContent = window.innerHeight;
            
            const sw = screen.width;
            const sh = screen.height;
            document.getElementById('sw').textContent = sw;
            document.getElementById('sh').textContent = sh;
            
            document.getElementById('ow').textContent = window.outerWidth;
            document.getElementById('oh').textContent = window.outerHeight;
            
            document.getElementById('dpr').textContent = window.devicePixelRatio.toFixed(2);
            document.getElementById('ua').textContent = navigator.userAgent;

            document.getElementById('ar').textContent = getCommonRatio(sw, sh);
        }

        window.addEventListener('resize', updateStats);
        updateStats();
    </script>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "content-type": "text/html;charset=UTF-8",
      },
    });
  },
};
