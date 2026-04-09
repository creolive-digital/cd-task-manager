using TaskManager.API.Models;

namespace TaskManager.API.Repositories.Interfaces;

public interface IClientRepository
{
    Task<IEnumerable<Client>> GetAllAsync();
    Task<Client?> GetByIdAsync(int id);
    Task<Client> CreateAsync(Client client);
    Task<Client?> UpdateAsync(int id, Client updated);
    Task<bool> DeleteAsync(int id);
}
