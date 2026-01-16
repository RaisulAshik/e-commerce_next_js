"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";
import { Box } from "@mui/material";

interface ImageWithFallbackProps extends Omit<ImageProps, "onError"> {
    readonly fallback?: string;
}

export function ImageWithFallback({
    src,
    alt,
    fallback = "/images/placeholder.png",
    ...props
}: ImageWithFallbackProps) {
    const [imgSrc, setImgSrc] = useState(src);
    const [hasError, setHasError] = useState(false);

    if (hasError) {
        return (
            <Box
                sx={{
                    width: "100%",
                    height: "100%",
                    bgcolor: "grey.100",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "3rem",
                }}
            >
                📷
            </Box>
        );
    }

    return (
        <Image
            {...props}
            src={imgSrc}
            alt={alt}
            onError={() => {
                setImgSrc(fallback);
                setHasError(true);
            }}
        />
    );
}

export default ImageWithFallback;