export function Button({ children, onClick, variant = 'primary', className }) {
  const base = "px-3 py-1.5 rounded-xl font-semibold transition";
  const styles =
    variant === 'secondary'
      ? "bg-gray-300 text-black hover:bg-gray-400"
      : "bg-blue-600 text-white hover:bg-blue-700";

  return (
    <button onClick={onClick} className={`${base} ${styles} ${className || ''}`}>
      {children}
    </button>
  );
}
