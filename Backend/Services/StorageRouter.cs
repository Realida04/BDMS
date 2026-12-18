namespace Backend.Services
{

    public class StorageRouter
    {
        public static  string? GetStorageTarget(string role)
        {
            return role switch
            {
                "Admin" => "Hospital",
                "User" => "Patient",
                _=> null
            };

        }

    }
}
