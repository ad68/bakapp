import React from 'react'
import type { ReactNode, ErrorInfo } from "react";
import ErrorIcon from '@/assets/images/error.png'
interface ErrorBoundaryProps {
    children: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}

class ErrorBoundary extends React.Component<
    ErrorBoundaryProps,
    ErrorBoundaryState
> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
        };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return {
            hasError: true,
            error,
        };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("ErrorBoundary caught:", error, errorInfo);
    }

    render() {
        const { hasError, error } = this.state;

        if (hasError) {
            return (
                <div style={{ padding: 24, textAlign: "left" }}>
                    {/* <div className="text-[30px] font-extrabold text-center text-primary">اپلیکیشن</div> */}
                    <div className="text-[18px] font-semibold text-rose-600 text-center">خطایی رخ داده است</div>
                    <div><img className="w-[150px] m-auto" src={ErrorIcon} /></div>

                    <p className='text-orange-400 bg-slate-600 rounded-xl p-2 text-lg mt-4 font-bold'>
                        {error?.message ?? "خطای نامشخص"}
                    </p>

                    {import.meta.env.DEV && error?.stack && (
                        <pre
                            className="text-left text-rose-500 font-bold pl-5 mt-2"
                        >
                            <code>
                                {error.stack}
                            </code>
                        </pre>
                    )}
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
