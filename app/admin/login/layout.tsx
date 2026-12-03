export default function AdminLoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-navy [&_input]:bg-white [&_input]:text-navy [&_input]:placeholder:text-muted-foreground">
      {children}
    </div>
  )
}
