window.LLEmployees = (() => {
  const KEY='locatorlab_employees';
  const departments=['Engineering','Quality Assurance','Human Resources','Finance','Sales','Operations'];
  const seed=[
    ['Aarav','Shah','aarav.shah@example.com','9876543210','Engineering','Software Engineer',85000,'2023-04-10','Active','Ahmedabad'],
    ['Diya','Patel','diya.patel@example.com','9876543211','Quality Assurance','QA Engineer',72000,'2022-11-21','Active','Ahmedabad'],
    ['Rohan','Mehta','rohan.mehta@example.com','9876543212','Finance','Financial Analyst',68000,'2021-08-16','Inactive','Vadodara'],
    ['Mira','Desai','mira.desai@example.com','9876543213','Human Resources','HR Specialist',61000,'2024-01-08','Active','Surat'],
    ['Kabir','Joshi','kabir.joshi@example.com','9876543214','Sales','Account Manager',79000,'2020-06-15','Inactive','Gandhinagar']
  ];
  function all(){let data;try{data=JSON.parse(localStorage.getItem(KEY)||'null');}catch{data=null;}if(!Array.isArray(data)){data=seed.map((r,i)=>({id:i+1001,firstName:r[0],lastName:r[1],email:r[2],phone:r[3],department:r[4],designation:r[5],salary:r[6],joiningDate:r[7],status:r[8],address:r[9]}));save(data);}return data;}
  function save(data){localStorage.setItem(KEY,JSON.stringify(data));}
  // Role-aware mutation permissions. Flaky users may edit existing employees only
  // so the intentional edit-validation/notification defects can be exercised.
  function currentUser(){return window.LLAuth?.session?.()||null;}
  function canCreate(){return currentUser()?.username==='validuser';}
  function canUpdate(){const u=currentUser();return Boolean(u)&&(u.username==='validuser'||u.username==='flakyuser');}
  function canDelete(){return currentUser()?.username==='validuser';}
  function nextId(data){return data.reduce((m,e)=>Math.max(m,Number(e.id)||1000),1000)+1;}
  function create(employee){if(!canCreate())return {ok:false,message:'Access denied. You do not have permission to add employees.'};const data=all();if(data.some(e=>e.email.toLowerCase()===employee.email.toLowerCase()))return {ok:false,message:'An employee with this email already exists.'};employee.id=nextId(data);data.push(employee);save(data);return {ok:true,employee};}
  function update(id,employee){if(!canUpdate())return {ok:false,message:'Access denied. You do not have permission to edit employees.'};const data=all();if(data.some(e=>String(e.id)!==String(id)&&e.email.toLowerCase()===employee.email.toLowerCase()))return {ok:false,message:'An employee with this email already exists.'};const i=data.findIndex(e=>String(e.id)===String(id));if(i<0)return {ok:false,message:'Employee not found.'};data[i]={...data[i],...employee,id:Number(id)};save(data);return {ok:true,employee:data[i]};}
  function remove(id){if(!canDelete())return false;const data=all();const next=data.filter(e=>String(e.id)!==String(id));if(next.length===data.length)return false;save(next);return true;}
  function get(id){return all().find(e=>String(e.id)===String(id));}
  return {all,create,update,remove,get,departments};
})();
