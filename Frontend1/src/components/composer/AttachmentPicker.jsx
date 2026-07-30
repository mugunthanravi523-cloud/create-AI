import React, { useRef } from 'react';
import { Paperclip } from 'lucide-react';
import Tooltip from '../common/Tooltip';

export default function AttachmentPicker({ onAddAttachment }) {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      onAddAttachment({
        name: file.name,
        size: file.size,
        type: file.type,
        url: URL.createObjectURL(file),
      });
    });
    e.target.value = '';
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        multiple
        className="hidden"
        accept="image/*,.pdf,.doc,.docx,.txt,.json,.csv"
      />
      <Tooltip text="Attach files or images" position="top">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="p-2.5 rounded-xl text-zinc-400 hover:text-zinc-100 hover:bg-white/10 transition-colors"
        >
          <Paperclip className="w-5 h-5" />
        </button>
      </Tooltip>
    </>
  );
}
