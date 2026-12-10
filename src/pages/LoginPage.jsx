import { ArrowLeft, Eye, EyeOff, LockKeyhole, ShoppingBasket } from 'lucide-react';
import { useState } from 'react';
const demoEmail = 'demo@stockmate.app';
const demoPassword = 'stockmate123';
export default function LoginPage({ onBack, onLogin }) {
  const [email,setEmail]=useState(demoEmail);
  const [password,setPassword]=useState(demoPassword);
  const [showPassword,setShowPassword]=useState(false);
  const [error,setError]=useState('');
  const submit=event=>{
    event.preventDefault();
    if(email.trim().toLowerCase()!==demoEmail||password!==demoPassword){setError('Those demo login details don’t match. Use the credentials shown below.');return;}
    setError('');
    onLogin();
  };
  return <main className="login-page"><div className="login-art"><button className="login-back" onClick={onBack}><ArrowLeft size={16}/> Back to StockMate</button><div className="login-art-copy"><span className="hero-kicker">YOUR STORE, IN SYNC</span><h1>Good to have you<br/>back.</h1><p>Keep your products, people, and store activity moving together.</p><div className="login-art-lines"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div><span className="login-art-foot">STOCKMATE · INVENTORY, IN ORDER</span></div><section className="login-panel"><a className="login-brand" href="#home" onClick={event=>{event.preventDefault();onBack();}}><span className="landing-brand-icon"><ShoppingBasket size={20}/></span><span>StockMate</span></a><div className="login-form-wrap"><span className="login-overline">WORKSPACE ACCESS</span><h2>Sign in to StockMate</h2><p>Enter the demo credentials to open your inventory workspace.</p><form onSubmit={submit}><label className="login-field"><span>Email address</span><input type="email" autoComplete="username" value={email} onChange={event=>setEmail(event.target.value)} required/></label><label className="login-field"><span>Password</span><span className="password-wrap"><input type={showPassword?'text':'password'} autoComplete="current-password" value={password} onChange={event=>setPassword(event.target.value)} required/><button type="button" aria-label={showPassword?'Hide password':'Show password'} onClick={()=>setShowPassword(!showPassword)}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></span></label>{error&&<div className="login-error" role="alert">{error}</div>}<button className="login-submit" type="submit">Log in to workspace <LockKeyhole size={16}/></button></form><div className="demo-credentials"><b>Demo login</b><span>Email <code>{demoEmail}</code></span><span>Password <code>{demoPassword}</code></span></div><small className="login-note">Demo access only. Authentication is not connected to a server yet.</small></div><button className="login-mobile-back" onClick={onBack}><ArrowLeft size={15}/> Back to landing page</button></section></main>;
}
