export async function extractColorsFromImage(file: File, maxColors: number = 4): Promise<string[]> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const objectUrl = URL.createObjectURL(file);

        img.onload = () => {
            URL.revokeObjectURL(objectUrl);
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            if (!ctx) {
                reject(new Error("Could not get canvas context"));
                return;
            }

            // Resize image to speed up processing
            const maxSize = 100;
            const scale = Math.min(maxSize / img.width, maxSize / img.height);
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;

            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;
            const colorMap: { [key: string]: number } = {};

            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const a = data[i + 3];

                // Skip transparent or semi-transparent pixels
                if (a < 128) continue;

                // Simple quantization to group similar colors
                const step = 24;
                const qr = Math.round(r / step) * step;
                const qg = Math.round(g / step) * step;
                const qb = Math.round(b / step) * step;

                const key = `${qr},${qg},${qb}`;
                colorMap[key] = (colorMap[key] || 0) + 1;
            }

            // Sort colors by frequency
            const sortedColors = Object.entries(colorMap)
                .sort(([, a], [, b]) => b - a)
                .slice(0, maxColors)
                .map(([key]) => {
                    const [r, g, b] = key.split(',').map(Number);
                    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
                });

            resolve(sortedColors);
        };

        img.onerror = (err) => reject(err);
        img.src = objectUrl;
    });
}
