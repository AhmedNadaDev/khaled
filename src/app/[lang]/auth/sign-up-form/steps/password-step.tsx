import { Eye, EyeOff } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React from "react";
import type { StepProps } from "../sign-up-form";

export const PasswordStep = ({
  formData,
  setFormData,
  classes,
  locale,
}: StepProps & { locale: string }) => {
  const [showPassword, setShowPassword] = React.useState(false);
  return (
    <div className="space-y-6">
      <div className={classes.outer}>
        <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
          Password
        </Label>
        <div className={classes.inner}>
          <Input
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            className={classes.input}
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={`absolute ${locale === "ar" ? "left-3" : "right-3"} text-white/40 outline-none hover:text-white/70 focus:ring-0`}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>
      <div className={classes.outer}>
        <Label className="mb-2 block text-sm font-medium text-[#CECFD2]">
          Confirm Password
        </Label>
        <div className={classes.inner}>
          <Input
            type={showPassword ? "text" : "password"}
            value={formData.confirmPassword}
            onChange={(e) =>
              setFormData({ ...formData, confirmPassword: e.target.value })
            }
            className={classes.input}
            placeholder="••••••••"
          />
        </div>
      </div>
      <p className="max-w-[640px] text-sm leading-relaxed text-[#FBFFE5]">
        * Password should be 8 characters long with at least an upper case
        letter, a digit & a special character
      </p>
      <div className="flex items-center space-x-2 px-1">
        <Checkbox
          id="rememberMe"
          checked={formData.rememberMe}
          onCheckedChange={(checked) =>
            setFormData({ ...formData, rememberMe: checked === true })
          }
          className="border-white/20 outline-none focus:ring-0 focus-visible:ring-0 data-[state=checked]:bg-[#4AFF35] data-[state=checked]:text-black"
        />
        <Label
          htmlFor="rememberMe"
          className="cursor-pointer text-sm font-medium text-[#CECFD2] outline-none select-none"
        >
          Remember Me
        </Label>
      </div>
    </div>
  );
};
