<script>
  import { authClient } from "../lib/auth-client";

  let loginEmail = $state("");
  let loginPassword = $state("");
  let registerName = $state("");
  let registerEmail = $state("");
  let registerPassword = $state("");
  let pendingAction = $state("");
  let errorMessage = $state("");
  let successMessage = $state("");

  async function signUp(event) {
    event.preventDefault();
    errorMessage = "";
    successMessage = "";
    pendingAction = "signup";

    try {
      const { error } = await authClient.signUp.email({
        email: registerEmail,
        password: registerPassword,
        name: registerName
      });

      if (error) {
        errorMessage = error.message || "Registration failed.";
      } else {
        successMessage = "Registration successful.";
      }
    } catch (error) {
      errorMessage =
        error instanceof Error ? error.message : "Registration failed.";
    } finally {
      pendingAction = "";
    }
  }

  async function signIn(event) {
    event.preventDefault();
    errorMessage = "";
    successMessage = "";
    pendingAction = "signin";

    try {
      const { error } = await authClient.signIn.email({
        email: loginEmail,
        password: loginPassword
      });

      if (error) {
        errorMessage = error.message || "Login failed.";
      } else {
        successMessage = "Login successful.";
      }
    } catch (error) {
      errorMessage = error instanceof Error ? error.message : "Login failed.";
    } finally {
      pendingAction = "";
    }
  }

  async function signOut() {
    errorMessage = "";
    successMessage = "";
    pendingAction = "signout";

    try {
      const { error } = await authClient.signOut();

      if (error) {
        errorMessage = error.message || "Sign out failed.";
      } else {
        successMessage = "Signed out successfully.";
      }
    } catch (error) {
      errorMessage =
        error instanceof Error ? error.message : "Sign out failed.";
    } finally {
      pendingAction = "";
    }
  }
</script>

<section class="auth-container" aria-labelledby="auth-heading">
  <h1 id="auth-heading">Account</h1>

  {#if errorMessage}
    <p class="message error" role="alert">{errorMessage}</p>
  {/if}
  {#if successMessage}
    <p class="message success" role="status">{successMessage}</p>
  {/if}

  <div class="forms">
    <form onsubmit={signIn}>
      <h2>Login</h2>
      <label>
        Email
        <input
          type="email"
          autocomplete="email"
          bind:value={loginEmail}
          required
        />
      </label>
      <label>
        Password
        <input
          type="password"
          autocomplete="current-password"
          bind:value={loginPassword}
          required
        />
      </label>
      <button type="submit" disabled={pendingAction !== ""}>
        {pendingAction === "signin" ? "Logging in..." : "Log in"}
      </button>
    </form>

    <form onsubmit={signUp}>
      <h2>Register</h2>
      <label>
        Name
        <input
          type="text"
          autocomplete="name"
          bind:value={registerName}
          required
        />
      </label>
      <label>
        Email
        <input
          type="email"
          autocomplete="email"
          bind:value={registerEmail}
          required
        />
      </label>
      <label>
        Password
        <input
          type="password"
          autocomplete="new-password"
          bind:value={registerPassword}
          required
        />
      </label>
      <button type="submit" disabled={pendingAction !== ""}>
        {pendingAction === "signup" ? "Registering..." : "Register"}
      </button>
    </form>
  </div>

  <button
    class="sign-out"
    type="button"
    onclick={signOut}
    disabled={pendingAction !== ""}
  >
    {pendingAction === "signout" ? "Signing out..." : "Sign out"}
  </button>
</section>

<style>
  .auth-container {
    max-width: 760px;
    margin: 2rem auto;
    padding: 0 1rem;
  }

  .forms {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1.5rem;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1.5rem;
    border-radius: 8px;
    background: white;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  input {
    padding: 0.65rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    font: inherit;
  }

  button {
    padding: 0.7rem 1rem;
    border: 0;
    border-radius: 4px;
    background: #007bff;
    color: white;
    font: inherit;
    cursor: pointer;
  }

  button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .message {
    padding: 0.75rem;
    border-radius: 4px;
  }

  .error {
    background: #f8d7da;
    color: #842029;
  }

  .success {
    background: #d1e7dd;
    color: #0f5132;
  }

  .sign-out {
    margin-top: 1rem;
    background: #555;
  }
</style>
