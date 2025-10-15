interface GoogleAuthButtonProps {
  onClick: () => void;
  text: string;
}

export function GoogleAuthButton({ onClick, text }: GoogleAuthButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-red-600 text-white font-bold py-3 rounded-full shadow-lg hover:bg-red-700 transition flex items-center justify-center gap-2 w-full"
    >
      <span>{text}</span>
    </button>
  );
}