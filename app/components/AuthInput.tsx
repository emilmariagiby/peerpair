interface AuthInputProps {
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

export function AuthInput({ type, placeholder, value, onChange, required = true }: AuthInputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      required={required}
      className="w-full px-4 py-3 rounded-full bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
      value={value}
      onChange={onChange}
    />
  );
}