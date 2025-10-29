type CardProps = {
  children: React.ReactNode;
};

export function Card({ children }: CardProps) {
  return (
    <div className="max-w-md mx-auto bg-zinc-800 rounded-xl shadow-lg p-8 text-center">
      {children}
    </div>
  );
}