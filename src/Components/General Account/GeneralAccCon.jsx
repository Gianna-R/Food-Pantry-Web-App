import "./GeneralAccCon.css";

export default function GeneralAccCon({header, footer}){
    return(
        <main className="generalacc-confirm" role="status">
            {header && <header className= "generalacc-confirm_header">{header}</header>}
            <section className="generalacc-confirm_body">
                <div className="generalacc-confirm_badge" aria-hidden="true">
                    <svg
                    viewBox="0 0 24 24"
                    width="40"
                    height="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    >
                        <path d="M5 12.5l4.5 4.5L19 7" />
                    </svg>
                </div>
                <h1 className="generalacc-confirm_title">Account Created!</h1>
                <p className="generalacc-confirm_message">
                    Please click the link in your email to verify your account.
                </p>
            </section>
            {footer && <footer className="generalacc-confirm_footer">{footer}</footer>}
        </main>
    )
}