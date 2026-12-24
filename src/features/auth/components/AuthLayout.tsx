import WelcomeImage from '../../../assets/welcome.svg'

const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="w-screen h-screen p-50 bg-brand-100">
      <div className="w-full h-full bg-gray-100 rounded-xl shadow-lg flex flex-row overflow-hidden">
        <div className="w-full flex-1 bg-brand-600 p-30">
          <h1 className="text-white text-4xl font-normal">DevSphere</h1>
          <img src={WelcomeImage} alt="" className="h-full w-full object-contain" />
        </div>

        <div className="w-full flex-1 px-50 py-30 flex flex-col bg-app  items-center">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
