window.LLAuth = (() => {
  const USERS = [
    {username:'validuser',password:'ValidUser@123',displayName:'Valid User'},
    {username:'invaliduser',password:'InvalidUser@123',displayName:'Invalid User'},
    {username:'flakyuser',password:'FlakyUser@123',displayName:'Flaky User'},
    {username:'profileuser',password:'ProfileUser@123',displayName:'Profile Test User',scenario:'profile-validation-bug'}
  ];
  const ATTEMPT_KEY='locatorlab_flaky_login_attempts_v2';
  const USER_PROFILE_KEY='locatorlab_user_profiles';
  function profiles(){try{return JSON.parse(localStorage.getItem(USER_PROFILE_KEY)||'{}');}catch{return {};}}
  function getUsers(){const saved=profiles();return USERS.map(u=>({username:u.username,displayName:saved[u.username]?.displayName||u.displayName,email:saved[u.username]?.email||`${u.username}@example.com`,mobile:saved[u.username]?.mobile||'9876543210',department:saved[u.username]?.department||'Quality Assurance',accountType:u.username==='validuser'?'Admin + Super Admin':'Standard User',roles:u.username==='validuser'?['Admin','Super Admin']:['Standard User'],scenario:u.scenario||'standard'}));}
  function updateUser(username,data){const current=session();if(!current||current.username!=='validuser')return {ok:false,message:'Access denied. Only the Admin + Super Admin account can update users.'};if(username==='invaliduser')return {ok:false,message:'This demo account is disabled and cannot be updated.'};const user=USERS.find(u=>u.username===username);if(!user)return {ok:false,message:'User not found.'};if(!data.displayName?.trim()||!data.email?.trim()||!data.mobile?.trim())return {ok:false,message:'Name, email and mobile are required.'};const saved=profiles();saved[username]={displayName:data.displayName.trim(),email:data.email.trim(),mobile:data.mobile.trim(),department:(data.department||'').trim()};localStorage.setItem(USER_PROFILE_KEY,JSON.stringify(saved));return {ok:true,user:getUsers().find(u=>u.username===username)};}
  function getUserProfile(username){return getUsers().find(u=>u.username===username)||null;}
  function login(username,password){
    const user=USERS.find(u=>u.username===username);
    if(username==='flakyuser'){
      // Correct credentials fail twice with a simulated network error; the third click succeeds.
      if(password!=='FlakyUser@123')return {ok:false,message:'Invalid username or password.'};
      const attempts=Number(localStorage.getItem(ATTEMPT_KEY)||0);
      if(attempts<2){
        localStorage.setItem(ATTEMPT_KEY,String(attempts+1));
        return {ok:false,message:`Network error: Unable to connect to the authentication service. Please retry. (Attempt ${attempts+1} of 2)`};
      }
      const session={username,displayName:'Flaky User',roles:['Standard User'],scenario:'network-flaky-login'};
      localStorage.setItem('locatorlab_session',JSON.stringify(session));
      return {ok:true,user:session};
    }
    if(username==='invaliduser') return {ok:false,message:'Invalid username or password.'};
    if(user && user.password===password){
      const session={username:user.username,displayName:user.displayName,roles:user.username==='validuser'?['Admin','Super Admin']:['Standard User'],isAdmin:user.username==='validuser',isSuperAdmin:user.username==='validuser',scenario:user.scenario||'standard'};
      localStorage.setItem('locatorlab_session',JSON.stringify(session));
      return {ok:true,user:session};
    }
    return {ok:false,message:'Invalid username or password.'};
  }
  function session(){try{const s=JSON.parse(localStorage.getItem('locatorlab_session')||'null');if(!s)return null;/* Backward-compatible role hydration for sessions created before this update. */if(s.username==='validuser'){s.roles=['Admin','Super Admin'];s.isAdmin=true;s.isSuperAdmin=true;}else{s.roles=['Standard User'];s.isAdmin=false;s.isSuperAdmin=false;}return s;}catch{return null;}}
  function hasRole(role){return session()?.roles?.includes(role)||false;}
  function canManageEmployees(){return hasRole('Admin')||hasRole('Super Admin');}
  function logout(){localStorage.removeItem('locatorlab_session');}
  function resetFlaky(){localStorage.removeItem(ATTEMPT_KEY);localStorage.removeItem('locatorlab_flaky_attempts');localStorage.removeItem('locatorlab_flaky_employee_validation_attempts');}
  function signup(username,password,confirm){
    if(!username.trim()||!password) return {ok:false,message:'Username and password are required.'};
    if(password!==confirm) return {ok:false,message:'Password confirmation does not match.'};
    if(USERS.some(u=>u.username===username)) return {ok:false,message:'That demo username already exists.'};
    return {ok:false,message:'Signup is disabled in this demo. Use one of the predefined accounts.'};
  }
  return {login,session,logout,resetFlaky,signup,getUsers,updateUser,getUserProfile,hasRole,canManageEmployees};
})();
