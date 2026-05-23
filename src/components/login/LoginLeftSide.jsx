const LoginLeftSide = () => {
  return (
    <div className="hidden md:flex bg-indigo-950 w-1/2 overflow-hidden relative border-r border-slate-200 h-screen">
      <div className="absolute -top-30 -left-30 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"></div>
      <div className="flex items-center justify-center flex-col px-14">
        <h1
          className="text-4xl lg:text-5xl font-medium
         text-white mb-6 leading-tight tracking-tight"
        >
          Employee <br /> Managament System
        </h1>
        <p className="text-slate-400 text-lg max-w-md leading-relaxed">
          Streamline your workforce operations, track attendance, manage
          payroll, and empower your team securely.
        </p>
      </div>
    </div>
  );
};
export default LoginLeftSide;
