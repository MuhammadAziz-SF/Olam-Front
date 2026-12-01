export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-10 sm:py-12 lg:py-[60px]">
      <div className="w-12 h-12 border-4 border-[#2858ff] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
