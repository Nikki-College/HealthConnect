"use client";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const LoginModal = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <Dialog open={open} onOpenChange={onClose}>
      {/* <DialogTrigger>
        <Button variant={"outline"}>{isLogin ? "Login" : "Sign Up"}</Button>
      </DialogTrigger> */}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isLogin ? "Login" : "Sign Up"}</DialogTitle>
          <DialogDescription>
            {isLogin
              ? "Enter your credentials to login"
              : "Fill in the details to create account."}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 mt-4">
          {isLogin && <Input placeholder="Full Name" />}
          <Input placeholder="Type Email here" />
          <Input placeholder="Type Password here" />
          <Button>{isLogin ? "Login" : "Sign Up"}</Button>
        </div>
        <p className="mt-4 text-center ">
          {isLogin ? "Don't have an account?" : "Already have an account"}
        </p>
        <button onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? " Sign Up" : "Login"}
        </button>
      </DialogContent>
    </Dialog>
  );
};
export default LoginModal;
