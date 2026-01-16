import { CloudUpload } from "@mui/icons-material";
import { Box, Typography } from "@mui/material";
import { useState } from "react";

// ImageUploader
interface ImageUploaderProps {
    onUpload: (files: File[]) => void;
    multiple?: boolean;
    accept?: string;
    maxSize?: number;
}

export function ImageUploader({
    onUpload, multiple = false, accept = "image/*", maxSize = 5 * 1024 * 1024,
}: ImageUploaderProps) {
    const [dragActive, setDragActive] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFiles = (files: FileList | null) => {
        if (!files) return;
        setError(null);

        const validFiles: File[] = [];
        Array.from(files).forEach((file) => {
            if (file.size > maxSize) {
                setError(`File ${file.name} exceeds maximum size`);
            } else {
                validFiles.push(file);
            }
        });

        if (validFiles.length > 0) onUpload(validFiles);
    };

    return (
        <Box
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => { e.preventDefault(); setDragActive(false); handleFiles(e.dataTransfer.files); }}
            sx={{
                border: "2px dashed", borderColor: dragActive ? "primary.main" : "divider",
                borderRadius: 2, p: 4, textAlign: "center", cursor: "pointer",
                bgcolor: dragActive ? "action.hover" : "transparent", transition: "all 0.2s",
            }}
        >
            <input
                type="file"
                accept={accept}
                multiple={multiple}
                onChange={(e) => handleFiles(e.target.files)}
                style={{ display: "none" }}
                id="file-upload"
            />
            <label htmlFor="file-upload" style={{ cursor: "pointer" }}>
                <CloudUpload sx={{ fontSize: 48, color: "text.secondary", mb: 1 }} />
                <Typography variant="body1" gutterBottom>Drag & drop or click to upload</Typography>
                <Typography variant="caption" color="text.secondary">
                    Max file size: {Math.round(maxSize / 1024 / 1024)}MB
                </Typography>
            </label>
            {error && <Typography color="error" variant="caption" sx={{ mt: 1, display: "block" }}>{error}</Typography>}
        </Box>
    );
}
export default ImageUploader;