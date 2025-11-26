import { ReactNode } from "react";

export interface button {
    id:string
    title: string;
    containerClass:string
    leftIcon?:React.ReactNode
    rightIcon?:React.ReactNode
    href:string
    
}
export interface bentoCardType {
   src:string
    title: ReactNode
    description:string
    className?:string
  
    
}