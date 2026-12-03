import {PrismaClient} from '@prisma/client';
import bcrypt from 'bcryptjs';
const db=new PrismaClient();
try{
 const recruiter=await db.profile.upsert({where:{email:'recruiter@example.com'},update:{},create:{email:'recruiter@example.com',name:'Demo Recruiter',role:'RECRUITER',password:await bcrypt.hash('recruiter123',12)}});
 await db.profile.upsert({where:{email:'applicant@example.com'},update:{},create:{email:'applicant@example.com',name:'Demo Applicant',role:'APPLICANT',password:await bcrypt.hash('applicant123',12)}});
 for(const title of ['Frontend Developer','Backend Developer','Software Engineer']){if(!await db.job.findFirst({where:{title,postedById:recruiter.id}}))await db.job.create({data:{title,company:'Demo Technologies',location:'Chennai',category:'Engineering',level:'Entry level',description:'Build and test maintainable software as part of a collaborative engineering team.',postedById:recruiter.id}});}
 console.log('Demo data ready');
}catch(e){console.error(e);process.exitCode=1;}finally{await db.$disconnect();}
