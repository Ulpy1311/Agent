/**
 * Tools & skills yang bisa di-attach ke chat di playground.
 * Tiap tool adalah aksi yang model bisa invoke untuk extend kemampuannya
 * (web search, file reading, dll).
 */

export type ToolCategory = "search" | "compute" | "creative" | "developer" | "productivity";

export type Tool = {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: ToolCategory;
  example: string;
};

export const TOOLS: Tool[] = [
  {
    id: "web-search",
    name: "Web Search",
    description: "Cari informasi real-time dari internet. Bisa filter by domain, time range, dan region.",
    icon: "Search",
    category: "search",
    example: "Cari harga Bitcoin minggu ini",
  },
  {
    id: "url-fetch",
    name: "URL Fetch",
    description: "Buka & baca konten dari URL manapun. Ekstrak text, metadata, atau ringkasan.",
    icon: "Link",
    category: "search",
    example: "Baca isi artikel dari URL ini",
  },
  {
    id: "calculator",
    name: "Calculator",
    description: "Hitung matematika kompleks, kalkulasi finansial, atau scientific computing.",
    icon: "Calculator",
    category: "compute",
    example: "Hitung compound interest 10 tahun",
  },
  {
    id: "code-exec",
    name: "Code Execution",
    description: "Jalankan Python/JS code di sandbox. Cocok untuk data analysis & prototyping.",
    icon: "Terminal",
    category: "compute",
    example: "Buat chart dari data CSV ini",
  },
  {
    id: "image-gen",
    name: "Image Generation",
    description: "Generate gambar dari text prompt via model image (Qwen Image, Wan, dll).",
    icon: "Image",
    category: "creative",
    example: "Buat logo untuk startup fintech",
  },
  {
    id: "image-vision",
    name: "Image Analysis",
    description: "Analisa gambar: OCR, object detection, scene description, chart reading.",
    icon: "Eye",
    category: "creative",
    example: "Apa isi chart ini?",
  },
  {
    id: "code-search",
    name: "Code Search",
    description: "Cari pattern di codebase. Support regex, language filter, refactoring hints.",
    icon: "Code",
    category: "developer",
    example: "Cari semua TODO di repo",
  },
  {
    id: "file-read",
    name: "File Reader",
    description: "Baca PDF, Word, Excel, CSV, dan puluhan format file lain.",
    icon: "FileText",
    category: "developer",
    example: "Ringkas PDF 50 halaman ini",
  },
  {
    id: "git-ops",
    name: "Git Operations",
    description: "Cek status, diff, log, branch info. Bikin commit & PR dengan AI-generated message.",
    icon: "GitBranch",
    category: "developer",
    example: "Buatkan commit message untuk diff ini",
  },
  {
    id: "calendar",
    name: "Calendar",
    description: "Cek jadwal, bikin meeting, set reminder. Sync dengan Google Calendar / Outlook.",
    icon: "Calendar",
    category: "productivity",
    example: "Schedule meeting dengan tim besok jam 10",
  },
  {
    id: "email",
    name: "Email",
    description: "Draft email, balas, atau sortir inbox. Bisa match tone (formal/casual).",
    icon: "Mail",
    category: "productivity",
    example: "Bikin email follow-up ke client",
  },
  {
    id: "task-manager",
    name: "Task Manager",
    description: "Bikin to-do, set priority, track progress. Auto-breakdown task besar jadi subtask.",
    icon: "CheckSquare",
    category: "productivity",
    example: "Breakdown project launching ini jadi task kecil",
  },
];

export const TOOL_CATEGORIES: Record<ToolCategory, { label: string; description: string }> = {
  search: { label: "Search & Browse", description: "Akses real-time data dari internet" },
  compute: { label: "Compute & Analysis", description: "Hitung, eksekusi, dan analisa data" },
  creative: { label: "Creative & Vision", description: "Generate dan analisa konten visual" },
  developer: { label: "Developer Tools", description: "Tools untuk coding dan development" },
  productivity: { label: "Productivity", description: "Bantu kerjaan harian kamu" },
};
