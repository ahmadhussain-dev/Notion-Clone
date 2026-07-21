import { Loader } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const spinnerVariants = cva(
    "text-muted-foreground animate-spin",
    {
        variants: {
            size: {
                default: "h-4 w-4",
                sm: "h-2 w-2",
                lg: "h-6 w-6",
                icon: "h-10 w-10"
            }
        },
        defaultVariants: {
            size: "default",
        },
    }
);

// Note: I capitalized SpinnerProps (PascalCase is standard for TypeScript interfaces)
interface SpinnerProps extends VariantProps<typeof spinnerVariants> {}

export const Spinner = ({
    size,
}: SpinnerProps) => {
    // Added the 'return' keyword here
    return <Loader className={cn(spinnerVariants({ size }))} />;
};

// Alternatively, you can use parentheses for an implicit return:
// export const Spinner = ({ size }: SpinnerProps) => (
//     <Loader className={cn(spinnerVariants({ size }))} />
// );