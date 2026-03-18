const PublicLayout = ({ onSearch }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onSearch={onSearch} />

      <main className="flex-grow pt-16">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};
