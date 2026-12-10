import { ArrowLeft, LockKeyhole, ShoppingBasket } from 'lucide-react';
import { useState } from 'react';
export default function LoginPage({ onBack, onLogin }) {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const submit=event=>{
    event.preventDefault();
    if(!email.trim()||!password){setError('Enter your email and password to continue.');return;}
    setError('');
    onLogin();
  };
  return <main className="login-page"><div className="login-art"><button className="login-back" onClick={onBack}><ArrowLeft size={16}/> Back to StockMate</button><div className="login-art-copy"><span className="hero-kicker">YOUR STORE, IN SYNC</span><h1>Good to have you<br/>back.</h1><p>Keep your products, people, and store activity moving together.</p><div className="login-art-lines"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div><span className="login-art-foot">STOCKMATE · INVENTORY, IN ORDER</span></div><section className="login-panel"><a className="login-brand" href="#home" onClick={event=>{event.preventDefault();onBack();}}><span className="landing-brand-icon"><ShoppingBasket size={20}/></span><span>StockMate</span></a><div className="login-form-wrap"><span className="login-overline">WORKSPACE ACCESS</span><h2>Sign in to StockMate</h2><p>Enter your account details to open your inventory workspace.</p><form onSubmit={submit}><label className="login-field"><span>Email address</span><input type="email" autoComplete="username" value={email} onChange={event=>setEmail(event.target.value)} placeholder="you@example.com" required/></label><label className="login-field"><span>Password</span><input type="password" autoComplete="current-password" value={password} onChange={event=>setPassword(event.target.value)} placeholder="Enter your password" required/></label>{error&&<div className="login-error" role="alert">{error}</div>}<button className="login-submit" type="submit">Log in to workspace <LockKeyhole size={16}/></button></form><small className="login-note">Demo mode: account verification is not connected to a server yet.</small></div><button className="login-mobile-back" onClick={onBack}><ArrowLeft size={15}/> Back to landing page</button></section></main>;
}
