
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  
  if (setIsLoggedIn === null ) {
    return <div className='min-h-screen flex item-center justify-center'>로딩 중 ....</div>
  }
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50">
      <div className="max-w-lg w-full bg-white p-8 rounded-xl shadow-sm border text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          서비스 메인화면
        </h1>
        <p className="text-gray-600 mb-8">React.js 와 Spring Boot로 구축된 인증 서비스</p>
      {
        isLoggedIn ? (
           <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to='/dashboard'
               className="bg-blue-600 hover:bg-blue-700 text-white font-medium 
               px-6 py-2.5 rounded-lg transition">마이페이지로 이동</Link>
              <form>
                <button type="submit"
                 className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200
                 text-gray-800 font-medium px-6 py-2.5 rounded-lg transition">로그아웃</button>
              </form>
            </div>
          ) : 
         (
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to='/login'
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium 
               px-6 py-2.5 rounded-lg transition">
                로그인
            </Link>
            <Link to='/signup'
            className="bg-white hover:bg-gray-50 text-gray-800 font-medium 
            px-6 py-2.5 rounded-lg border transition">회원가입</Link>
          </div>  
         ) 
      }
      </div> 
    </main>
  )
}
