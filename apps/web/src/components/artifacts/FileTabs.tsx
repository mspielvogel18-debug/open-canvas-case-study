"use client";

import { ArtifactFile } from "@opencanvas/shared/types";

interface FileTabsProps {
  files: ArtifactFile[];
  activeFileIndex: number;
  onSelectFile: (index: number) => void;
}

export function FileTabs({ files, activeFileIndex, onSelectFile }: FileTabsProps) {
  return (
    <div className="flex flex-row border-b border-gray-200 bg-gray-50 overflow-x-auto">
      {files.map((file, index) => (
        <button
          key={index}
          onClick={() => onSelectFile(index)}
          className={`px-4 py-2 text-sm font-medium whitespace-nowrap border-r border-gray-200 transition-colors ${
            index === activeFileIndex
              ? "bg-white text-blue-600 border-b-2 border-b-blue-600"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          {file.name}
        </button>
      ))}
    </div>
  );
}
