<?php
// Simple newsletter subscription handler
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
    
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = "Please enter a valid email address.";
    } else {
        // Here you would typically:
        // 1. Save to database
        // 2. Send confirmation email
        // 3. Add to mailing list service (MailChimp, etc.)
        
        $success = true;
    }
}

// Redirect back with status
if (isset($success)) {
    header('Location: index.php?newsletter_success=1');
} elseif (isset($error)) {
    header('Location: index.php?newsletter_error=' . urlencode($error));
} else {
    header('Location: index.php');
}
exit;
?>