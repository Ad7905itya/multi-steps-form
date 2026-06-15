'use client'

export default function StepFive() {
    return (
        <div className="flex flex-col items-center justify-center h-full px-4 text-center py-16">
            <img src="/assets/images/icon-thank-you.svg" alt="Thank You" className="w-20 h-20 mb-8" />
            <h1 className="text-4xl text-(--Blue-950) font-bold mb-4 mt-2">
                Thank you!
            </h1>
            <p className="text-(--Grey-500) text-wrap text-lg leading-relaxed  max-w-xs">
                Thanks for confirming your subscription! We hope you have fun 
                using our platform. If you ever need support, please feel free 
                to email us at support@loremgaming.com.
            </p>
        </div>
    );
}