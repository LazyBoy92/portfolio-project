export const measureLoadTime = (start: number): number => {
    return performance.now() - start;
};

export const optimizeImage = (image: HTMLImageElement, quality: number): void => {
    if (image.complete) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (ctx) {
            canvas.width = image.width;
            canvas.height = image.height;
            ctx.drawImage(image, 0, 0);
            canvas.toBlob((blob) => {
                if (blob) {
                    const optimizedImage = new Image();
                    optimizedImage.src = URL.createObjectURL(blob);
                    image.src = optimizedImage.src;
                }
            }, 'image/jpeg', quality);
        }
    }
};