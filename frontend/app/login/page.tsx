"use client";

import { FormEvent, useState } from "react";

export default function LoginPage() {
    const defaultState = {
        email: "",
        password: "",
        error: "",
        loggedIn: false
    };


    const [componentState, setComponentState] = useState(defaultState);


    function onSubmit(event: FormEvent) {        
        event.preventDefault();

        if (componentState.email === "" || componentState.password === "") {
            setComponentState(
                {
                    ...componentState,
                    error: "Email and password are required"
                }
            );
            return;
        }

        if (componentState.email.toLowerCase() === "demo@store.test" && componentState.password === "secret123") {

            setComponentState(
                {
                    ...componentState,
                    email: componentState.email.toLowerCase(),
                    loggedIn: true
                }
            );
            return;
        }

        
        setComponentState(
            {
                ...componentState,
                error: "Invalid email or password"
            }
        );

    }

    function updateEmail(value: string) {
        setComponentState(
            {
                ...componentState,
                email: value
            }
        );
    }

    function updatePassword(value: string) {
        setComponentState(
            {
                ...componentState,
                password: value
            }
        );
    }

    function onSignOut(event: FormEvent) {        
        event.preventDefault();

        setComponentState(defaultState);
    }

    if (componentState.loggedIn) {
        return (
            <>
                <p data-testid="welcome">
                    Welcome back, {componentState.email}
                </p>
                <form onSubmit={onSignOut} noValidate>
                    <button type="submit">Sign Out</button>
                </form>
            </>
        );
    }


    return (
        <>
            <h1>Sign in</h1>

            <form onSubmit={onSubmit} noValidate>
                <label htmlFor="user-email">
                Email
                <input id="user-email" type="email" value={componentState.email} onChange={(e) => updateEmail(e.target.value)} />
                </label>
                <label htmlFor="user-password">
                Password
                <input id="user-password" type="password" value={componentState.password} onChange={(e) => updatePassword(e.target.value)} />
                </label>

                {componentState.error !== "" && (
                    <p role="alert" data-testid="error">
                        {componentState.error}
                    </p>
                )}
                
                <button type="submit">Sign in</button>
            </form>
      </>
    );
}