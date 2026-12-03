import React, { useState } from 'react'
import { fetchWithAuth } from '../lib/api'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate();

  const handleSumit = async(e:React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('')

    const res = await fetchWithAuth('/api/auth/login',{
      method : 'POST',
      body : JSON.stringify({email,password }) // Spring Boot DTO 필드명에 맞게 수정
    })
    if(res.ok){
      const data = await res.json();
      const token = data.accessToken || data.token
      if(token) {
        localStorage.setItem('accessToken' , token)
      }
      //(선택)  Refresh Token도 함께 내려주는 경우
      if(data.refreshToken){
          localStorage.setItem('refreshToken' , data.refreshToken)
      }
      navigate('/dashboard')
    }else{
      setError('아이디 또는 비밀번호가 올바르지 않습니다.')
    }
  }
  return (
  <div className="max-w-sm mx-auto mt-20 p-6 border rounded-lg shadow-sm ">
    <h1 className="text-2xl font-bold mb-6">로그인</h1>

    <form  onSubmit={handleSumit} className="flex flex-col gap-4">
      <input name="email"
            type="email"
            placeholder="이메일"
            required
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="border p-2 rounede" />
      <input name="password"
            type="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            placeholder="비밀번호"
            required
            className="border p-2 rounede" />      
      { error && <p className='text-red-500 text-sm'>{error}</p>}      
      <button type="submit"
         className="bg-blue-600 text-white p-2 rouned hover:bg-blue-700
         disabled:bg-gray-400">
        로그인  
      </button>      
    </form>
   </div>
  )
}
