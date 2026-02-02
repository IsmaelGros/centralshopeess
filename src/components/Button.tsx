import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';

type ButtonProps = {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
    className?: string;
    to?: string;
    href?: string;
    onClick?: () => void;
    target?: string;
    rel?: string;
    disabled?: boolean;
};

const Button = ({
    variant = 'primary',
    size = 'md',
    children,
    className,
    to,
    href,
    disabled,
    ...props
}: ButtonProps) => {
    const baseStyles = "inline-flex items-center justify-center rounded-xl font-bold transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95";

    const variants = {
        primary: "bg-accent text-white shadow-lg shadow-accent/20 hover:shadow-accent/40",
        secondary: "bg-navy-dark text-white border border-white/10 hover:bg-navy-dark/90 shadow-xl shadow-navy-dark/20",
        outline: "bg-transparent border border-white/20 text-white hover:bg-white/10 backdrop-blur-sm",
        ghost: "bg-transparent text-navy-dark hover:text-primary transition-colors",
        accent: "bg-accent text-white shadow-lg shadow-accent/20 hover:shadow-accent/40 hover:bg-accent/90",
    };

    const sizes = {
        sm: "h-8 px-4 text-sm",
        md: "h-9 px-6 text-base",
        lg: "h-11 px-8 text-lg",
    };

    const classes = cn(baseStyles, variants[variant], sizes[size], className);

    if (to) {
        return (
            <Link to={to} className={classes} {...(props as any)}>
                {children}
            </Link>
        );
    }

    if (href) {
        return (
            <a href={href} className={classes} {...(props as any)}>
                {children}
            </a>
        );
    }

    return (
        <button className={classes} disabled={disabled} {...(props as any)}>
            {children}
        </button>
    );
};

export default Button;
