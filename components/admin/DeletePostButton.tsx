"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deletePost } from "@/app/admin/actions";

export default function DeletePostButton({ id }: { id: string }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleDelete() {
    startTransition(async () => {
      await deletePost(id);
      router.refresh();
    });
  }

  if (confirming) {
    return (
      <span className="inline-flex items-center gap-2">
        <button
          onClick={handleDelete}
          disabled={pending}
          className="rounded px-2 py-1 text-xs font-semibold text-white bg-stamp hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Đang xóa..." : "Xác nhận xóa"}
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="rounded px-2 py-1 text-xs text-steel hover:text-ink"
        >
          Hủy
        </button>
      </span>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="text-xs font-medium text-stamp hover:underline"
    >
      Xóa
    </button>
  );
}
