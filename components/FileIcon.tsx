import {
  File,
  FileImage,
  FileText,
  FileVideo,
  FileArchive,
  FileCode,
  FileAudio,
  FileJson,
  FileSpreadsheet,
} from "lucide-react";

interface Props {
  filename: string;
}

export function FileIcon({ filename }: Props) {
  const extension = filename.split(".").pop()?.toLowerCase();
  const iconProps = { className: "h-5 w-5 text-gray-600", strokeWidth: 1.5 };

  switch (extension) {
    // Image Files
    case "png":
    case "jpg":
    case "jpeg":
    case "gif":
    case "svg":
    case "webp":
      return <FileImage {...iconProps} />;

    // Document Files
    case "pdf":
    case "txt":
    case "md":
    case "doc":
    case "docx":
      return <FileText {...iconProps} />;

    // Video Files
    case "mp4":
    case "mov":
    case "avi":
    case "mkv":
      return <FileVideo {...iconProps} />;

    // Audio Files
    case "mp3":
    case "wav":
    case "ogg":
      return <FileAudio {...iconProps} />;

    // Compressed/Archive Files
    case "zip":
    case "rar":
    case "7z":
    case "tar":
    case "gz":
      return <FileArchive {...iconProps} />;

    // Code & Script Files
    case "js":
    case "jsx":
    case "ts":
    case "tsx":
    case "html":
    case "css":
    case "py":
    case "java":
    case "c":
    case "cpp":
    case "go":
    case "sh":
      return <FileCode {...iconProps} />;

    // Data Files
    case "json":
      return <FileJson {...iconProps} />;
    case "csv":
    case "xlsx":
      return <FileSpreadsheet {...iconProps} />;

    // Default Fallback
    default:
      return <File {...iconProps} />;
  }
}
