import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchWithAuth, logoutApi } from '../lib/api';

export default function DashboardPage() {
  const [userInfo, setUserInfo] = useState<string | null>(null)
  const navigate = useNavigate();

  useEffect(()=>{
    fetchWithAuth('/api/auth/me')
    .then(async(res) =>{
        if(!res.ok){
          navigate('/login', {replace : true})
          return
        }
        const text = await res.text();
        setUserInfo(text);
    })
    .catch(()=>navigate('/login', {replace : true}) )
  },[navigate])

  const handleLogout = async() => {
    await logoutApi();
    navigate('/login')
  }
  //인증 확인이 끝나기 전에는 빈화면이나 로딩 표시(권한 없는 화면 노출 방지)
  if(!userInfo) {
    return <div className='text-center mt-20'>인증 확인 중...</div>
  }
  return (
     <div className="max-w-md mx-auto mt-20 p-6 border rouned-lg">
      <h1 className="text-xl font-bold mb-4">마이페이지</h1>
      <p className='mb-6 text-gray-700'>{userInfo}</p>
   
      <button onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded">
          로그아웃
      </button>

    </div>
  )
}
