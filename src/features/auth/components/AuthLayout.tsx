const AuthLayout: React.FC<{ children: React.ReactNode; image: string }> = ({ children, image }) => {
  return (
    <div className="w-screen min-h-screen p-50 bg-brand-100 flex justify-center items-center">
      <div className="w-4/5 h-4/5 bg-gray-100 rounded-xl shadow-lg flex flex-row overflow-hidden">
        <div className="w-full flex-1 bg-brand-600 p-30">
          <h1 className="text-white text-4xl font-normal">DevSphere</h1>
          <img src={image} alt="" className="h-full w-full object-contain" />
        </div>
        <div className="w-full flex-1 px-50 py-30 flex flex-col bg-app  items-center">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
