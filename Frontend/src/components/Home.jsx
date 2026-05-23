import React from 'react';
import Banner from './Banner';
import Latest from './Latest';
import Featured from './Featured';
import Writers from './Writers';

export default function Home() {
    return (
        <>

            <Banner />

            <section id="latest">
                <Latest />
            </section>

            <section id="featured">
                <Featured />
            </section>

            <section id="writers">
                <Writers />
            </section>

        </>
    )
}
