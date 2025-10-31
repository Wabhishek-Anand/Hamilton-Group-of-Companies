<?php
// Simple contact form handler
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Sanitize input data
    $first_name = htmlspecialchars(trim($_POST['first_name']));
    $last_name = htmlspecialchars(trim($_POST['last_name']));
    $email = filter_var($_POST['email'], FILTER_SANITIZE_EMAIL);
    $phone = htmlspecialchars(trim($_POST['phone']));
    $service = htmlspecialchars(trim($_POST['service']));
    $project_budget = htmlspecialchars(trim($_POST['project_budget']));
    $message = htmlspecialchars(trim($_POST['message']));
    
    // Validate required fields
    if (empty($first_name) || empty($last_name) || empty($email) || empty($service) || empty($message)) {
        $error = "Please fill in all required fields.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = "Please enter a valid email address.";
    } else {
        // Here you would typically:
        // 1. Save to database
        // 2. Send email notification
        // 3. Send confirmation email to user
        
        // For demonstration, we'll just simulate success
        $success = true;
        
        // Email content (you would send this via mail() function or email service)
        $email_content = "
        New Contact Form Submission:
        
        Name: $first_name $last_name
        Email: $email
        Phone: $phone
        Service: $service
        Budget: $project_budget
        Message: $message
        
        Submitted: " . date('Y-m-d H:i:s');
        
        // Uncomment to actually send email:
        // mail('info@hamiltongroup.com', 'New Contact Form Submission', $email_content);
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Form - Hamilton Group</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body class="bg-gray-50 py-16">
    <div class="max-w-2xl mx-auto px-4">
        <div class="bg-white rounded-lg shadow-lg p-8">
            <?php if (isset($success)): ?>
                <div class="text-center">
                    <div class="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        <i class="fas fa-check text-green-600 text-2xl"></i>
                    </div>
                    <h1 class="text-2xl font-bold text-gray-800 mb-4">Thank You!</h1>
                    <p class="text-gray-600 mb-6">
                        Your message has been sent successfully. Our team will review your inquiry and 
                        get back to you within 24 hours.
                    </p>
                    <a href="index.php" class="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md transition-colors duration-200">
                        Return to Home
                    </a>
                </div>
            <?php elseif (isset($error)): ?>
                <div class="text-center">
                    <div class="bg-red-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        <i class="fas fa-exclamation-triangle text-red-600 text-2xl"></i>
                    </div>
                    <h1 class="text-2xl font-bold text-gray-800 mb-4">Error</h1>
                    <p class="text-red-600 mb-6"><?php echo $error; ?></p>
                    <a href="index.php?page=contact" class="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md transition-colors duration-200">
                        Go Back
                    </a>
                </div>
            <?php else: ?>
                <div class="text-center">
                    <p class="text-gray-600">No form data received.</p>
                    <a href="index.php?page=contact" class="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md transition-colors duration-200">
                        Back to Contact
                    </a>
                </div>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>