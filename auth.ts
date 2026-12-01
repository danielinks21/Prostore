import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import CredentialsProvider from "next-auth/providers/credentials";

import { compareSync } from "bcrypt-ts-edge";
import type { NextAuthConfig } from "next-auth";
import { NextResponse } from "next/server";
export const  config = {

    pages : {
        signIn: '/sign-in',
        error: '/sign-in',
    },
    session: {
        strategy: 'jwt',
        maxAge: 30 * 24 * 60 * 60, // 30 days
    },
adapter: PrismaAdapter(prisma),
    providers: [CredentialsProvider ({
        credentials: {
            email: { type: "email" },
            password: {  type: "password"},
       },
       async authorize(credentials) {
        if(credentials == null) return null;

        //find user in db
        const user = await prisma.user.findFirst({
            where: {
                email: credentials.email as string,
            }
        });
//check if user exists and password is correct
        if (user && user.password) {

        const isMatch = compareSync(credentials.password as string, user.password);

        //if password is correct return user and


    if (isMatch) {

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        };
    }
}
  //if user does not exist or password is incorrect return null
    return null;
    }
})
],
callbacks: {
    async session({session, token} : any) {
        if (session.user) {
            if (token.sub) {
                session.user.id = token.sub;
            }
            session.user.role = token.role;
            session.user.name = token.name;
        }
        return session;
    },
    async jwt({token,user,trigger,session} : any ){
        //Assign user fields to token
        if(user ) {
token.role = user.role;

//if user has no name then use email
if(user.name === 'NO_NAME'){
 token.name = user.email!.split('@')[0];

 // Upate database to reflect the token name
 await prisma.user.update({
    where: {id: user.id},
    data: {name: token.name}
 })
}
        }
        return token;

    },
    authorized({request,auth}: any){
        // check from session cart cookie
        if(!request.cookies.get('sessionCartId')) {
//generate  new seesion cart id cookie
const sessionCartId = crypto.randomUUID();

//Clone the req headers
const newRequestHeaders = new Headers(request.headers);

// Create new response and add the new headers
const response = NextResponse.next({
    request : {
        headers: newRequestHeaders
    }
});
//set newly generated sessionCartId in the response cookies
response.cookies.set('sessionCartId',sessionCartId);
return response;
        } else {
            return true;
        }
    }
}
} satisfies NextAuthConfig;

export  const  {handlers, auth,signIn,signOut} = NextAuth(config);