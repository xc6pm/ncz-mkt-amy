import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt } from "@graphprotocol/graph-ts"
import {
  ItemDelisted,
  ItemListed,
  ItemMetadataUpdated,
  ItemPriceUpdated,
  ItemSold,
  NFTApproved,
  NFTRemoved,
  OwnershipTransferred,
  Paused,
  Unpaused
} from "../generated/NietzschessNFTMarketplace/NietzschessNFTMarketplace"

export function createItemDelistedEvent(
  nftContract: Address,
  tokenId: BigInt,
  seller: Address
): ItemDelisted {
  let itemDelistedEvent = changetype<ItemDelisted>(newMockEvent())

  itemDelistedEvent.parameters = new Array()

  itemDelistedEvent.parameters.push(
    new ethereum.EventParam(
      "nftContract",
      ethereum.Value.fromAddress(nftContract)
    )
  )
  itemDelistedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  itemDelistedEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )

  return itemDelistedEvent
}

export function createItemListedEvent(
  nftContract: Address,
  tokenId: BigInt,
  seller: Address,
  price: BigInt,
  metadata: string
): ItemListed {
  let itemListedEvent = changetype<ItemListed>(newMockEvent())

  itemListedEvent.parameters = new Array()

  itemListedEvent.parameters.push(
    new ethereum.EventParam(
      "nftContract",
      ethereum.Value.fromAddress(nftContract)
    )
  )
  itemListedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  itemListedEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )
  itemListedEvent.parameters.push(
    new ethereum.EventParam("price", ethereum.Value.fromUnsignedBigInt(price))
  )
  itemListedEvent.parameters.push(
    new ethereum.EventParam("metadata", ethereum.Value.fromString(metadata))
  )

  return itemListedEvent
}

export function createItemMetadataUpdatedEvent(
  nftContract: Address,
  tokenId: BigInt,
  oldMetadata: string,
  newMetadata: string
): ItemMetadataUpdated {
  let itemMetadataUpdatedEvent = changetype<ItemMetadataUpdated>(newMockEvent())

  itemMetadataUpdatedEvent.parameters = new Array()

  itemMetadataUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "nftContract",
      ethereum.Value.fromAddress(nftContract)
    )
  )
  itemMetadataUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  itemMetadataUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "oldMetadata",
      ethereum.Value.fromString(oldMetadata)
    )
  )
  itemMetadataUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "newMetadata",
      ethereum.Value.fromString(newMetadata)
    )
  )

  return itemMetadataUpdatedEvent
}

export function createItemPriceUpdatedEvent(
  nftContract: Address,
  tokenId: BigInt,
  oldPrice: BigInt,
  newPrice: BigInt
): ItemPriceUpdated {
  let itemPriceUpdatedEvent = changetype<ItemPriceUpdated>(newMockEvent())

  itemPriceUpdatedEvent.parameters = new Array()

  itemPriceUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "nftContract",
      ethereum.Value.fromAddress(nftContract)
    )
  )
  itemPriceUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  itemPriceUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "oldPrice",
      ethereum.Value.fromUnsignedBigInt(oldPrice)
    )
  )
  itemPriceUpdatedEvent.parameters.push(
    new ethereum.EventParam(
      "newPrice",
      ethereum.Value.fromUnsignedBigInt(newPrice)
    )
  )

  return itemPriceUpdatedEvent
}

export function createItemSoldEvent(
  nftContract: Address,
  tokenId: BigInt,
  seller: Address,
  buyer: Address,
  price: BigInt
): ItemSold {
  let itemSoldEvent = changetype<ItemSold>(newMockEvent())

  itemSoldEvent.parameters = new Array()

  itemSoldEvent.parameters.push(
    new ethereum.EventParam(
      "nftContract",
      ethereum.Value.fromAddress(nftContract)
    )
  )
  itemSoldEvent.parameters.push(
    new ethereum.EventParam(
      "tokenId",
      ethereum.Value.fromUnsignedBigInt(tokenId)
    )
  )
  itemSoldEvent.parameters.push(
    new ethereum.EventParam("seller", ethereum.Value.fromAddress(seller))
  )
  itemSoldEvent.parameters.push(
    new ethereum.EventParam("buyer", ethereum.Value.fromAddress(buyer))
  )
  itemSoldEvent.parameters.push(
    new ethereum.EventParam("price", ethereum.Value.fromUnsignedBigInt(price))
  )

  return itemSoldEvent
}

export function createNFTApprovedEvent(nftContract: Address): NFTApproved {
  let nftApprovedEvent = changetype<NFTApproved>(newMockEvent())

  nftApprovedEvent.parameters = new Array()

  nftApprovedEvent.parameters.push(
    new ethereum.EventParam(
      "nftContract",
      ethereum.Value.fromAddress(nftContract)
    )
  )

  return nftApprovedEvent
}

export function createNFTRemovedEvent(nftContract: Address): NFTRemoved {
  let nftRemovedEvent = changetype<NFTRemoved>(newMockEvent())

  nftRemovedEvent.parameters = new Array()

  nftRemovedEvent.parameters.push(
    new ethereum.EventParam(
      "nftContract",
      ethereum.Value.fromAddress(nftContract)
    )
  )

  return nftRemovedEvent
}

export function createOwnershipTransferredEvent(
  previousOwner: Address,
  newOwner: Address
): OwnershipTransferred {
  let ownershipTransferredEvent =
    changetype<OwnershipTransferred>(newMockEvent())

  ownershipTransferredEvent.parameters = new Array()

  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam(
      "previousOwner",
      ethereum.Value.fromAddress(previousOwner)
    )
  )
  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam("newOwner", ethereum.Value.fromAddress(newOwner))
  )

  return ownershipTransferredEvent
}

export function createPausedEvent(account: Address): Paused {
  let pausedEvent = changetype<Paused>(newMockEvent())

  pausedEvent.parameters = new Array()

  pausedEvent.parameters.push(
    new ethereum.EventParam("account", ethereum.Value.fromAddress(account))
  )

  return pausedEvent
}

export function createUnpausedEvent(account: Address): Unpaused {
  let unpausedEvent = changetype<Unpaused>(newMockEvent())

  unpausedEvent.parameters = new Array()

  unpausedEvent.parameters.push(
    new ethereum.EventParam("account", ethereum.Value.fromAddress(account))
  )

  return unpausedEvent
}
