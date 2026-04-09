using TaskManager.API.DTOs.Client;
using TaskManager.API.Models;

namespace TaskManager.API.Services.Interfaces;

public interface IClientService
{
    Task<IEnumerable<Client>> GetAllAsync();
    Task<Client?> GetByIdAsync(int id);
    Task<Client> CreateAsync(CreateClientDto dto);
    Task<Client?> UpdateAsync(int id, CreateClientDto dto);
    Task<bool> DeleteAsync(int id);
}
