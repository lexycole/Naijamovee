## Project Title
NaijaMovee
Founder: Taiwo Sunday

1. User Registration & Login (with roles)
Allow two types of users:
- Business Users (Fleet Owners / Logistics Managers)
- Drivers / Transport Operators
### Features:
- Email or phone number signup
- Secure login with password (option to add OTP later)
- Role-based dashboard (Business vs Driver)


2. Business Dashboard
Main interface for logistics companies or SMEs to manage shipments.
### Features:
- "Create Shipment" form:
- Pickup location
- Delivery location
- Type of goods
- Vehicle type required
- Budget/Rate
- Shipment history table
- Shipment status tracker (Pending, In Progress, Delivered)
- Driver assignment view


3. Driver Dashboard
Simple view for drivers to accept and complete delivery tasks.
### Features:
- View list of available shipments
- Accept or reject a delivery
- Mark delivery as “Picked Up” and “Delivered”
- See delivery details (locations, goods, client)


4. Real-Time Tracking (Lite Version)
- Use Google Maps or Mapbox API to show driver's live location
- Allow business user to track current shipment on a map
- Add a basic “ETA” estimation logic (manual or via API)


5. Blockchain Log (Testnet or Mock)
- For each completed shipment, log a summary record to a blockchain (or simulate with a JSON hash + time stamp)
- Display public transaction ID on the delivery confirmation page
 (This can use a testnet like Oasis or a simple mock that mimics future smart contracts.)

6. Delivery Receipt Page (Optional for MVP)
- Generate a summary page after delivery with:
- Date/time
- Driver name
- Business name
- GPS summary
- Blockchain proof ID (testnet hash or simulation)


7. Admin Dashboard (Internal Use Only)
For you and your small team to manage everything behind the scenes.
Features:
- View all users (businesses + drivers)
- Approve or deactivate users
- View all shipment records
- Edit or remove shipments
- Simple activity logs


8. Basic Notifications 
- Email or SMS when a delivery is accepted or marked completed
- You can integrate Twilio, Firebase, or just email for now.

### SWE: Akinro Olawale