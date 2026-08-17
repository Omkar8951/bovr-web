import type { ReactNode } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./../style/layout.css"

type LayoutProps = {
    children: ReactNode;
    showHeader?: boolean;
    showFooter?: boolean;
};

function Layout({
    children,
    showHeader = true,
    showFooter = true
}: LayoutProps) {
    return (

        <div className="layout">
            {showHeader && <Header />}
            <main className="content">
                {children}
            </main>
            {showFooter && <Footer />}
        </div>
    )
}
export default Layout;