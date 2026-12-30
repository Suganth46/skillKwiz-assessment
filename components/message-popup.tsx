"use client";

import { CheckCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

interface MessagePopupProps {
  open: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export default function MessagePopup({ open, title, message, onClose }: MessagePopupProps) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-w-sm text-center text-[#272727]">
        <CheckCircle className="w-14 h-14 text-green-600 mx-auto" />
        <DialogTitle className="text-2xl text-center">{title}</DialogTitle>
        <DialogDescription className="text-center text-base text-gray-700 break-words">
          {message}
        </DialogDescription>
        <button
          type="button"
          onClick={onClose}
          className="mx-auto px-6 py-2 rounded bg-[#335f92] text-white"
        >
          Close
        </button>
      </DialogContent>
    </Dialog>
  );
}