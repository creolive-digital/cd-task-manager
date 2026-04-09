using Microsoft.EntityFrameworkCore;
using TaskManager.Application.Interfaces.Repositories;
using TaskManager.Application.Models;
using TaskManager.Infrastructure.Data;

namespace TaskManager.Infrastructure.Repositories;

public class ClientRepository(AppDbContext db) : IClientRepository
{
    public async Task<IEnumerable<Client>> GetAllAsync() =>
        await db.Clients.Include(c => c.Projects).ToListAsync();

    public async Task<Client?> GetByIdAsync(int id) =>
        await db.Clients.Include(c => c.Projects).FirstOrDefaultAsync(c => c.Id == id);

    public async Task<Client> CreateAsync(Client client)
    {
        db.Clients.Add(client);
        await db.SaveChangesAsync();
        return client;
    }

    public async Task<Client?> UpdateAsync(int id, Client updated)
    {
        var client = await db.Clients.FindAsync(id);
        if (client is null) return null;

        client.Name = updated.Name;
        client.Email = updated.Email;
        client.Phone = updated.Phone;
        client.Address = updated.Address;

        await db.SaveChangesAsync();
        return client;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var client = await db.Clients.FindAsync(id);
        if (client is null) return false;

        db.Clients.Remove(client);
        await db.SaveChangesAsync();
        return true;
    }
}
